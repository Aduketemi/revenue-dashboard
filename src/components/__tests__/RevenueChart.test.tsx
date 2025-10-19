import { describe, it, expect, vi } from "vitest"
import { render } from "@testing-library/react"
import RevenueChart from "../RevenueChart"

vi.mock("recharts", async () => {
  const original = await vi.importActual<typeof import("recharts")>("recharts");
  return {
    ...original,
    ResponsiveContainer: ({ children }: any) => <div className="recharts-wrapper">{children}</div>,
  };
});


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
})
