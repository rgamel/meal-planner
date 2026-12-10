import { GroceryItem } from 'types'

import { GroceryLineItem } from './GroceryLineItem'

type GroceryItemsProps = {
  items: GroceryItem[]
  deleteGroceryItem?: (item: GroceryItem) => void
}

export function GroceryItems({ items, deleteGroceryItem }: GroceryItemsProps) {
  return (
    <ul className="list-inside">
      {items.map((groceryItem: GroceryItem) => {
        const itemId = `${groceryItem.uomId}|${groceryItem.itemId}/${String(groceryItem.isAldi)}`
        return (
          <div>
            <GroceryLineItem groceryItem={groceryItem} deleteGroceryItem={deleteGroceryItem} itemId={itemId} />
          </div>
        )
      })}
    </ul>
  )
}
