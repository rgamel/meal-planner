import { isEmpty } from 'lodash'
import { GroceryItem } from 'types'

import { GroceryItems } from './GroceryItems'

export default function GroceryList({ groceries, isAldi }: { groceries: GroceryItem[]; isAldi?: boolean }) {
  return (
    <details className="px-6 py-4">
      <summary>
        <div className="inline">{`${isAldi ? 'Aldi' : 'Schnucks'}: ${groceries.length}`}</div>
      </summary>
      <GroceryItems items={groceries} />
    </details>
  )
}
