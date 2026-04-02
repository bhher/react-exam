/** 4번 자식: 상품 하나 — props로 받은 데이터 출력 */
export default function ProductItem({ product }) {
  return (
    <div>
      {product.name} - {product.price}원
    </div>
  )
}
