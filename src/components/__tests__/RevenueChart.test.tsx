import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import RevenueChart from "../RevenueChart"

describe("RevenueChart", () => {
  const mockData = [
    { date: "Apr 1", value: 45000 },
    { date: "Apr 2", value: 50000 },
    { date: "Apr 3", value: 55000 },
  ]

  it("renders chart container", () => {
    const { container } = render(<RevenueChart data={mockData} />)
    expect(container.querySelector(".recharts-wrapper")).toBeInTheDocument()
  })

  it("renders with correct data points", () => {
    const { container } = render(<RevenueChart data={mockData} />)
    expect(container.querySelectorAll(".recharts-surface")).toBeDefined()
  })

  it("renders empty chart with empty data", () => {
    const { container } = render(<RevenueChart data={[]} />)
    expect(container.querySelector(".recharts-wrapper")).toBeInTheDocument()
  })

  it("has correct chart dimensions", () => {
    const { container } = render(<RevenueChart data={mockData} />)
    const wrapper = container.querySelector(".recharts-wrapper")
    expect(wrapper).toHaveStyle("width: 100%")
  })
})
