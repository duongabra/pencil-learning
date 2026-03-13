'use client'

interface Stat {
  id: string
  label: string
  value: string
  icon: string
  iconColor: string
}

const stats: Stat[] = [
  {
    id: 'revenue',
    label: 'Tổng Doanh Thu',
    value: '2.5 tỷ VNĐ',
    icon: 'attach_money',
    iconColor: 'text-success',
  },
  {
    id: 'orders',
    label: 'Đơn Hàng',
    value: '1,234',
    icon: 'shopping_bag',
    iconColor: 'text-vintage-gold',
  },
  {
    id: 'products',
    label: 'Sản Phẩm',
    value: '456',
    icon: 'inventory_2',
    iconColor: 'text-accent',
  },
  {
    id: 'customers',
    label: 'Khách Hàng',
    value: '8,901',
    icon: 'person',
    iconColor: 'text-primary',
  },
]

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-paper paper-texture border-4 border-sepia rounded-lg p-6 flex flex-col gap-4 shadow-vintage-lg hover:shadow-vintage transition-shadow relative overflow-hidden"
        >
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-vintage-gold/30"></div>
          
          <span className={`material-symbols-rounded ${stat.iconColor} text-4xl relative z-10`}>
            {stat.icon}
          </span>
          <div className="text-4xl font-display font-bold text-text-primary text-shadow-vintage relative z-10">{stat.value}</div>
          <div className="text-base text-text-secondary font-body relative z-10">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
