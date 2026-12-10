import { isEmpty } from 'lodash'
import partition from 'lodash/fp/partition'
import { GroceryItem } from 'types'

import { GroceryItems } from './GroceryItems'

export type GroceryLineItemProps = {
  groceryItem: GroceryItem
  deleteGroceryItem?: (item: GroceryItem) => void
  itemId: string
}

export default function GroceryMasterList({ groceries }: { groceries: GroceryItem[] }) {
  const [aldi, schnucks] = partition('isAldi', groceries)

  return (
    <div className="">
      {!isEmpty(aldi) ? (
        <details className="px-6 py-4">
          <summary>
            <div className="inline">{`Aldi: ${aldi.length}`}</div>
          </summary>
          <GroceryItems items={aldi} />
        </details>
      ) : null}
      {!isEmpty(schnucks) ? (
        <details className="px-6 py-4">
          <summary>
            <div className="inline">{`Schnucks: ${schnucks.length}`}</div>
          </summary>
          <GroceryItems items={aldi} />
        </details>
      ) : null}
    </div>
  )
}
