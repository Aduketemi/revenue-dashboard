import { Home, BarChart3, Wallet } from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-8 gap-8">
      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300">
        <Home size={24} />
      </div>
      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300">
        <BarChart3 size={24} />
      </div>
      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300">
        <Wallet size={24} />
      </div>
    </aside>
  )
}
