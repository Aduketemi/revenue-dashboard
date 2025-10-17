import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import Sidebar from "../Sidebar"

describe("Sidebar", () => {
  it("renders sidebar container", () => {
    const { container } = render(<Sidebar />)
    expect(container.querySelector("aside")).toBeInTheDocument()
  })

  it("renders navigation icons", () => {
    const { container } = render(<Sidebar />)
    const icons = container.querySelectorAll("svg")
    expect(icons.length).toBeGreaterThan(0)
  })

  it("has correct styling classes", () => {
    const { container } = render(<Sidebar />)
    const sidebar = container.querySelector("aside")
    expect(sidebar).toHaveClass("w-20", "bg-white", "border-r")
  })
})
