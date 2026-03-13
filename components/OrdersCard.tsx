'use client'

interface Order {
  id: string
  customer: string
  product: string
  amount: string
  status: 'delivered' | 'delivering' | 'pending'
}

const orders: Order[] = [
  {
    id: '#DH001234',
    customer: 'Nguyễn Văn A',
    product: '2.5kg Thanh Long',
    amount: '112,500 VNĐ',
    status: 'delivered',
  },
  {
    id: '#DH001233',
    customer: 'Trần Thị B',
    product: '5kg Xoài',
    amount: '175,000 VNĐ',
    status: 'delivering',
  },
  {
    id: '#DH001232',
    customer: 'Lê Văn C',
    product: '10kg Gạo',
    amount: '280,000 VNĐ',
    status: 'delivered',
  },
]

const statusConfig = {
  delivered: { label: 'Đã giao', color: 'text-success', bg: 'bg-success/10' },
  delivering: { label: 'Đang giao', color: 'text-warning', bg: 'bg-warning/10' },
  pending: { label: 'Chờ xử lý', color: 'text-text-muted', bg: 'bg-text-muted/10' },
}

export default function OrdersCard() {
  return (
    <div className="bg-paper paper-texture border-4 border-sepia rounded-lg p-6 flex flex-col gap-5 shadow-vintage-lg relative overflow-hidden">
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-vintage-gold/30"></div>
      
      <h2 className="text-2xl font-display font-bold text-text-primary text-shadow-vintage relative z-10">Đơn Hàng Gần Đây</h2>

      <div className="flex flex-col gap-4 relative z-10">
        {orders.map((order) => {
          const status = statusConfig[order.status]
          return (
            <div
              key={order.id}
              className="flex flex-col gap-3 p-4 bg-background border-2 border-sepia/30 rounded-lg shadow-vintage hover:shadow-vintage-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-base font-body font-bold text-text-primary">{order.id}</span>
                <span className={`text-xs font-body font-semibold px-2 py-1 rounded ${status.color} ${status.bg} border border-current`}>
                  {status.label}
                </span>
              </div>
              <div className="text-sm text-text-secondary font-body">
                {order.customer} • {order.product}
              </div>
              <div className="text-base font-body font-bold text-text-primary">{order.amount}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
