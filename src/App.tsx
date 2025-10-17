import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import RevenuePage from "./pages/RevenuePage"
import FloatingSidebar from "./components/FloatingSidebar"
import FilterDrawer from "./components/FilterDrawer"
import { useState } from "react"

function App() {
  const [filterOpen, setFilterOpen] = useState(false)
  
  return (
    <div className="flex h-screen ">
      {/* <Sidebar /> */}
      <FloatingSidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-auto">
          <RevenuePage onFilterClick={() => setFilterOpen(true)}/>
        </main>
      </div>
       <FilterDrawer isOpen={filterOpen} onClose={() => setFilterOpen(false)} />
    </div>
  )
}

export default App
