'use client'

import Sidebar from './Sidebar'
import Header from './Header'
import StatsGrid from './StatsGrid'
import ProductsCard from './ProductsCard'
import OrdersCard from './OrdersCard'
import ChartCard from './ChartCard'

export default function Dashboard() {
  return (
    <div className="flex h-screen w-screen overflow-hidden relative">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header />
        <main className="flex-1 overflow-y-auto p-8 relative z-10">
          <StatsGrid />
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 mt-6">
            <div className="flex flex-col gap-6">
              <ProductsCard />
              <ChartCard />
            </div>
            <OrdersCard />
          </div>
        </main>
      </div>
    </div>
  )
}
