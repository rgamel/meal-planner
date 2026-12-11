import { Button } from 'components/Button'
import { PageTitle } from 'components/PageTitle'
import Fraction from 'fraction.js'
import { isEmpty, partition } from 'lodash/fp'
import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'

import { usePlans, useRecipes, useSelectedRecipes, useShoppedItems } from '../../app/hooks'
import { AddFab } from './AddFab'
import { AddGroceryItemModal } from './AddGroceryItemModal'
import GroceryList from './GroceryList'
import { addNewGroceryItemToPlan } from './utils/addNewGroceryItemToPlan'
import { getAllGroceries } from './utils/getAllGroceries'

function Groceries() {
  const [isGroceryDialogOpen, setIsGroceryDialogOpen] = useState(false)
  const { selectedRecipes } = useSelectedRecipes()
  const { plans, selectedPlanId, updatePlan } = usePlans()
  const { recipes } = useRecipes()
  const { clearAllShopped } = useShoppedItems()

  function handleCloseDialog() {
    setIsGroceryDialogOpen(false)
  }
  function handleOpenDialog() {
    return setIsGroceryDialogOpen(true)
  }

  function handleSave(quantity: Fraction, uomId: string, itemId: string, isAldi: boolean) {
    const selectedPlanWithNewItem = addNewGroceryItemToPlan(
      { quantity: quantity.toString(), uomId, itemId, isAldi },
      plans[selectedPlanId],
    )
    updatePlan(selectedPlanWithNewItem)
    handleCloseDialog()
  }

  const groceries = getAllGroceries(selectedRecipes, recipes, plans, selectedPlanId)
  const [aldi, schnucks] = partition('isAldi', groceries)
  return selectedPlanId ? (
    <div>
      <div className="flex justify-center">
        <PageTitle>
          <RouterLink to={`/plans/${selectedPlanId}`}>{plans[selectedPlanId].name}</RouterLink>
        </PageTitle>
      </div>

      <section className="stack">
        {!isEmpty(aldi) && <GroceryList groceries={aldi} isAldi />}
        {!isEmpty(schnucks) && <GroceryList groceries={schnucks} />}
      </section>

      <div className="actions">
        <Button onClick={clearAllShopped}>Clear All</Button>
      </div>
      <AddGroceryItemModal
        isGroceryDialogOpen={isGroceryDialogOpen}
        handleCloseDialog={handleCloseDialog}
        handleSave={handleSave}
      />
      <AddFab onClick={handleOpenDialog} />
    </div>
  ) : (
    <div className="my-6 flex justify-center">
      <p className="text-lg">No plan selected. Select a plan to see groceries.</p>
    </div>
  )
}

export default Groceries
