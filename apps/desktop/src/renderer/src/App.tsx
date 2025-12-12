import { Refine } from '@refinedev/core'
import {testData} from '../providers/data-provider'
import { ShowProduct } from '../pages/products/ShowProduct'

const App = () => {
  return (
    <Refine dataProvider={testData}>
      <ShowProduct/>
    </Refine>
  )
}

export default App