'use client'

interface Product {
  id: string
  name: string
  price: string
  stock: string
  image: string
}

const products: Product[] = [
  {
    id: '1',
    name: 'Thanh Long Ruột Đỏ',
    price: '45,000 VNĐ/kg',
    stock: 'Còn lại: 120kg',
    image: '/api/placeholder/80/80',
  },
  {
    id: '2',
    name: 'Xoài Cát Hòa Lộc',
    price: '35,000 VNĐ/kg',
    stock: 'Còn lại: 85kg',
    image: '/api/placeholder/80/80',
  },
  {
    id: '3',
    name: 'Gạo ST25',
    price: '28,000 VNĐ/kg',
    stock: 'Còn lại: 200kg',
    image: '/api/placeholder/80/80',
  },
]

export default function ProductsCard() {
  return (
    <div className="bg-paper paper-texture border-4 border-sepia rounded-lg p-6 flex flex-col gap-5 shadow-vintage-lg relative overflow-hidden">
      {/* Decorative corner */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-vintage-gold/30"></div>
      
      <div className="flex items-center justify-between relative z-10">
        <h2 className="text-2xl font-display font-bold text-text-primary text-shadow-vintage">Sản Phẩm Nổi Bật</h2>
        <button className="text-primary text-base font-body font-semibold hover:text-sepia transition-colors border-b-2 border-transparent hover:border-primary">
          Xem tất cả →
        </button>
      </div>

      <div className="flex flex-col gap-4 relative z-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-4 p-4 bg-background border-2 border-sepia/30 rounded-lg shadow-vintage hover:shadow-vintage-lg transition-shadow"
          >
            <div className="w-24 h-24 bg-vintage-tan border-2 border-sepia rounded-md flex-shrink-0 shadow-vintage overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <h3 className="text-lg font-body font-semibold text-text-primary">{product.name}</h3>
              <div className="text-base font-body font-medium text-accent">{product.price}</div>
              <div className="text-sm text-text-muted font-body">{product.stock}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
