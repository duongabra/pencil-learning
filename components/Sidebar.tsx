'use client'

import { useState } from 'react'

interface MenuItem {
  id: string
  label: string
  icon: string
  active?: boolean
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', active: true },
  { id: 'products', label: 'Sản Phẩm', icon: 'inventory_2' },
  { id: 'orders', label: 'Đơn Hàng', icon: 'shopping_cart' },
  { id: 'customers', label: 'Khách Hàng', icon: 'people' },
]

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('dashboard')

  return (
    <aside className="w-[280px] bg-primary-dark paper-texture flex flex-col gap-2 p-6 border-r-4 border-sepia shadow-vintage-lg relative">
      {/* Decorative corner */}
      <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-vintage-gold opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-vintage-gold opacity-30"></div>
      
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 relative z-10">
        <span className="material-symbols-rounded text-vintage-tan text-4xl text-shadow-vintage">eco</span>
        <h1 className="text-vintage-tan text-2xl font-display font-bold text-shadow-vintage">Nông Sản VN</h1>
      </div>

      {/* Menu Items */}
      <nav className="flex flex-col gap-2 relative z-10">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveItem(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all font-body ${
              activeItem === item.id
                ? 'bg-primary-light text-vintage-cream shadow-vintage border-2 border-vintage-gold/50'
                : 'text-vintage-tan/90 hover:bg-primary/50 hover:text-vintage-cream border-2 border-transparent'
            }`}
          >
            <span className="material-symbols-rounded text-2xl">{item.icon}</span>
            <span className="text-lg font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
