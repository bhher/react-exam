import ProductItem from './ProductItem.jsx'

const PRODUCTS = [
  { id: 1, name: '노트북', price: 1000000 },
  { id: 2, name: '마우스', price: 20000 },
]

/** 4번 부모: 상품 배열 관리, 자식에 props 전달, map 렌더링 */
export default function Problem4() {
  return (
    <div>
      {PRODUCTS.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  )
}
