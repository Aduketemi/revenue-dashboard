import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import MetricsPanel from "../MetricsPanel"

describe("MetricsPanel", () => {
  const mockMetrics = [
    { label: "Ledger Balance", value: 0 },
    { label: "Total Payout", value: 55080 },
    { label: "Total Revenue", value: 175580 },
  ]

  it("renders all metrics", () => {
    render(<MetricsPanel metrics={mockMetrics} />)
    expect(screen.getByText("Ledger Balance")).toBeInTheDocument()
    expect(screen.getByText("Total Payout")).toBeInTheDocument()
    expect(screen.getByText("Total Revenue")).toBeInTheDocument()
  })

  it("displays correct metric values", () => {
    render(<MetricsPanel metrics={mockMetrics} />)
    expect(screen.getByText(/USD 0.00/)).toBeInTheDocument()
    expect(screen.getByText(/USD 55,080.00/)).toBeInTheDocument()
    expect(screen.getByText(/USD 175,580.00/)).toBeInTheDocument()
  })

  it("renders info icons for each metric", () => {
    const { container } = render(<MetricsPanel metrics={mockMetrics} />)
    const infoIcons = container.querySelectorAll("svg")
    expect(infoIcons.length).toBeGreaterThan(0)
  })

  it("renders empty when no metrics provided", () => {
    const { container } = render(<MetricsPanel metrics={[]} />)
    expect(container.querySelectorAll(".bg-white").length).toBe(0)
  })

  it("formats large numbers correctly", () => {
    const largeMetrics = [{ label: "Large Value", value: 1234567.89 }]
    render(<MetricsPanel metrics={largeMetrics} />)
    expect(screen.getByText(/USD 1,234,567.89/)).toBeInTheDocument()
  })
})
