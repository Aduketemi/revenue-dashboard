import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Navbar from "../Navbar"

describe("Navbar", () => {
  it("renders navigation links", () => {
    render(<Navbar />)
    expect(screen.getByText(/Home/)).toBeInTheDocument()
    expect(screen.getByText(/Analytics/)).toBeInTheDocument()
    expect(screen.getByText(/Revenue/)).toBeInTheDocument()
    expect(screen.getByText(/CRM/)).toBeInTheDocument()
    expect(screen.getByText(/Apps/)).toBeInTheDocument()
  })

  it("renders user profile indicator", () => {
    render(<Navbar />)
    expect(screen.getByText("OJ")).toBeInTheDocument()
  })

  it("renders notification icon", () => {
    const { container } = render(<Navbar />)
    const icons = container.querySelectorAll("svg")
    expect(icons.length).toBeGreaterThan(0)
  })

  it("has Revenue link highlighted", () => {
    render(<Navbar />)
    const revenueLink = screen.getByText(/Revenue/).closest("button")
    expect(revenueLink).toHaveClass("bg-black", "text-white")
  })
})
