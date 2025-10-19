import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
// import Sidebar from "../Sidebar"
import FloatingSidebar from "../FloatingSidebar"

describe("Sidebar", () => {
  it("renders sidebar container", () => {
    const { container } = render(<FloatingSidebar />)
    expect(container.querySelector(".fixed")).toBeInTheDocument()
  })

  it("renders navigation icons", () => {
    const { container } = render(<FloatingSidebar />)
    const icons = container.querySelectorAll("img")
    expect(icons.length).toBeGreaterThan(0)
  })

  it("has correct styling classes", () => {
    const { container } = render(<FloatingSidebar />)
    const sidebar = container.querySelector(".fixed")
    expect(sidebar).toHaveClass("left-4", "top-1/2", "-translate-y-1/2", "z-40")
  })
})
