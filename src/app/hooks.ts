import { collection, deleteDoc, doc, DocumentData, getDocs, QuerySnapshot, setDoc } from 'firebase/firestore/lite'
import { omit, partition, set, values } from 'lodash/fp'
import { nanoid } from 'nanoid'
import { Dispatch, SetStateAction, useContext } from 'react'
import { Plan } from 'types'

import { db } from './firebase'
import { RecipesContext } from './recipeContext'

const MS_IN_FIVE_MINUTES = 300_000

function persist(collection: Record<string, any>, collectionName: string, timestamp: number): void {
  const data = { collection, ttl: timestamp + MS_IN_FIVE_MINUTES }
  localStorage.setItem(collectionName, JSON.stringify(data))
}

function retrieve(collectionName: string) {
  const now = Date.now()
  try {
    const retrieved = JSON.parse(localStorage.getItem(collectionName) ?? '')
    if (retrieved.ttl < now) {
      localStorage.removeItem(collectionName)
      return null
    }
    return retrieved
  } catch (err) {
    console.error('problem retrieving data: ', err)
    return null
  }
}

export function useFirebase() {
  function mapCollectionById(snapshot: QuerySnapshot<DocumentData>) {
    const result: Record<string, DocumentData & { id: string }> = {}
    snapshot.forEach((document) => {
      result[document.id] = { ...document.data(), id: document.id }
    })
    return result
  }

  async function getCollection(collectionName: string): Promise<Record<string, DocumentData & { id: string }>> {
    // add in some rudimentary caching??
    const cached = retrieve(collectionName)

    if (cached) return cached.collection

    const c = await getDocs(collection(db, collectionName))
    const mapped = mapCollectionById(c)
    persist(mapped, collectionName, Date.now())
    return mapped
  }

  async function addRecord<T>(listName: string, id: string, item: Record<string, T>) {
    await setDoc(doc(db, listName, id), item)
  }

  async function deleteRecord(listName: string, id: string) {
    await deleteDoc(doc(db, listName, id))
  }

  return { getCollection, addRecord, deleteRecord }
}

const listNames = {
  plans: 'plans',
  ingredients: 'ingredients',
  uoms: 'uoms',
  recipes: 'recipes',
  categories: 'categories',
  selectedRecipes: 'selectedRecipes',
} as const

type ListName = (typeof listNames)[keyof typeof listNames]

function useGenericFns<T extends { id: string }>(
  list: Record<string, T>,
  setList: Dispatch<SetStateAction<Record<string, T>>>,
  listName: ListName,
) {
  const { addRecord: upsertRecord, deleteRecord } = useFirebase()

  function addFn(item: Omit<T, 'id'>) {
    const id = nanoid()
    const itemWithId = { ...item, id } as T

    setList((prev) => ({ ...prev, ...{ [id]: itemWithId } }))
    void upsertRecord(listName, id, item)

    return itemWithId
  }

  function deleteFn(id: string) {
    setList((prev) => omit(id, prev))
    void deleteRecord(listName, id)
  }

  function updateFn(item: T) {
    setList(set(item.id, item, list))
    void upsertRecord(listName, item.id, omit('id', item))
  }

  return {
    addFn,
    deleteFn,
    updateFn,
  }
}

export function useIngredients() {
  const { ingredients, setIngredients } = useContext(RecipesContext)
  const { addFn, deleteFn } = useGenericFns(ingredients, setIngredients, listNames.ingredients)

  return {
    ingredients,
    addIngredient: addFn,
    deleteIngredient: deleteFn,
  }
}

export function useUoms() {
  const { uoms, setUoms } = useContext(RecipesContext)
  const { addFn, deleteFn } = useGenericFns(uoms, setUoms, listNames.uoms)

  return {
    uoms,
    addUom: addFn,
    deleteUom: deleteFn,
  }
}

export function useRecipes() {
  const { recipes, setRecipes } = useContext(RecipesContext)
  const { addFn, deleteFn, updateFn } = useGenericFns(recipes, setRecipes, listNames.recipes)

  return {
    recipes,
    addRecipe: addFn,
    deleteRecipe: deleteFn,
    updateRecipe: updateFn,
  }
}

export function useCategories() {
  const { categories, setCategories } = useContext(RecipesContext)
  const { addFn, deleteFn } = useGenericFns(categories, setCategories, listNames.categories)

  return {
    categories,
    addCategory: addFn,
    deleteCategory: deleteFn,
  }
}

export function usePlans() {
  const { plans, setPlans, selectedPlanId, setSelectedPlanId } = useContext(RecipesContext)
  const { addFn, deleteFn, updateFn } = useGenericFns(plans, setPlans, listNames.plans)
  const [pinnedPlans, unpinnedPlans] = partition((plan) => plan.pinned, values(plans))

  function togglePinned(id: string) {
    const plan = plans[id]
    updateFn({ ...plan, pinned: !plan.pinned })
  }

  function initPlan() {
    return { name: '', recipes: [], shoppedItems: [], groceries: [] }
  }

  function addNewPlan(name: string): Plan {
    return addFn({ ...initPlan(), name })
  }

  return {
    plans,
    pinnedPlans,
    unpinnedPlans,
    togglePinned,
    selectedPlanId,
    setSelectedPlanId,
    addPlan: addFn,
    addNewPlan,
    deletePlan: deleteFn,
    updatePlan: updateFn,
  }
}

export function usePlannedQuantity() {
  const { plans, updatePlan, selectedPlanId } = usePlans()
  const currentPlan = plans[selectedPlanId]

  function updatePlannedQuantity(id: string, quantity: string) {
    const _recipes = currentPlan?.recipes ?? []

    const indexToUpdate = _recipes?.findIndex((r) => r.id === id)

    if (indexToUpdate === -1) return

    const updatedRecipes = [..._recipes]
    updatedRecipes.splice(indexToUpdate, 1, { id, quantity })

    updatePlan({ ...currentPlan, recipes: updatedRecipes })
  }

  return updatePlannedQuantity
}

export function useShoppedItems() {
  const { plans, updatePlan, selectedPlanId } = usePlans()
  const currentPlan = plans[selectedPlanId]
  const shoppedItems = currentPlan?.shoppedItems ?? []

  function removeShopped(id: string) {
    const shoppedWithout = shoppedItems.filter((item) => item !== id)
    updatePlan({ ...currentPlan, shoppedItems: shoppedWithout })
  }

  function addShopped(id: string) {
    const shoppedWith = [...shoppedItems, id]
    updatePlan({ ...currentPlan, shoppedItems: shoppedWith })
  }

  function handleToggleShopped(id: string) {
    if (shoppedItems.includes(id)) {
      removeShopped(id)
      return
    }

    addShopped(id)
  }

  function clearAllShopped() {
    updatePlan({ ...currentPlan, shoppedItems: [] })
  }

  return {
    shoppedItems: shoppedItems ?? [],
    handleToggleShopped,
    clearAllShopped,
  }
}

export function useSelectedRecipes() {
  const { recipes } = useContext(RecipesContext)
  const { plans, updatePlan, selectedPlanId } = usePlans()

  const recipesForCurrentPlan = plans[selectedPlanId]?.recipes ?? []

  function removeRecipe(id: string) {
    const selectedWithout = recipesForCurrentPlan.filter((r) => r.id !== id)
    updatePlan({ ...plans[selectedPlanId], recipes: selectedWithout })
  }

  function addRecipe(id: string) {
    const selectedWith = [...recipesForCurrentPlan, { id, quantity: '1' }]
    updatePlan({ ...plans[selectedPlanId], recipes: selectedWith })
  }

  function handleSelectRecipe(id: string) {
    if (!recipes[id]) return

    if (!plans[selectedPlanId]) return

    if (recipesForCurrentPlan.map((r) => r.id).includes(id)) {
      removeRecipe(id)
      return
    }

    addRecipe(id)
  }

  function clearAllSelected() {
    updatePlan({ ...plans[selectedPlanId], recipes: [], shoppedItems: [] })
  }

  return {
    selectedRecipes: recipesForCurrentPlan,
    handleSelectRecipe,
    clearAllSelected,
  }
}
