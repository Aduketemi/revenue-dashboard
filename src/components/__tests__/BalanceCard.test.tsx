import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import BalanceCard from "../BalanceCard"

describe("BalanceCard", () => {
  it("renders balance correctly", () => {
    render(<BalanceCard balance={120500} />)
    expect(screen.getByText(/USD 120,500.00/)).toBeInTheDocument()
  })

  it("displays Available Balance label", () => {
    render(<BalanceCard balance={50000} />)
    expect(screen.getByText("Available Balance")).toBeInTheDocument()
  })

  it("renders Withdraw button", () => {
    render(<BalanceCard balance={100000} />)
    const button = screen.getByRole("button", { name: /Withdraw/ })
    expect(button).toBeInTheDocument()
  })

  it("calls onWithdraw when button is clicked", async () => {
    const handleWithdraw = vi.fn()
    const user = userEvent.setup()
    render(<BalanceCard balance={100000} onWithdraw={handleWithdraw} />)

    const button = screen.getByRole("button", { name: /Withdraw/ })
    await user.click(button)

    expect(handleWithdraw).toHaveBeenCalledOnce()
  })

  it("formats large numbers with commas", () => {
    render(<BalanceCard balance={1234567.89} />)
    expect(screen.getByText(/USD 1,234,567.89/)).toBeInTheDocument()
  })

  it("formats decimal places correctly", () => {
    render(<BalanceCard balance={100} />)
    expect(screen.getByText(/USD 100.00/)).toBeInTheDocument()
  })
})
