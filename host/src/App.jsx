import { lazy, Suspense } from 'react'
import './App.css'
const ProductList = lazy(()=> import("products/ProductList"))
function App() {

  return (
    <>
     <h2>Host Application</h2>
     <hr/>
     <Suspense fallback={<p>Loading products...</p>}>
      <ProductList />
     </Suspense>
    </>
  )
}

export default App
