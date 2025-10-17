"use client"

import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import TransactionList from "../TransactionList"

describe("TransactionList", () => {
  const mockTransactions = [
    {
      id: "1",
      title: "Psychology of Money",
      author: "Roy Cash",
      amount: 600,
      date: "Apr 03,2022",
      icon: "✓",
    },
    {
      id: "2",
      title: "Buy me a coffee",
      author: "Jonathan Smart",
      amount: 100,
      date: "Apr 02,2022",
      icon: "✓",
    },
  ]

  it("renders transaction count", () => {
    render(<TransactionList transactions={mockTransactions} />)
    expect(screen.getByText("2 Transactions")).toBeInTheDocument()
  })

  it("renders all transactions", () => {
    render(<TransactionList transactions={mockTransactions} />)
    expect(screen.getByText("Psychology of Money")).toBeInTheDocument()
    expect(screen.getByText("Buy me a coffee")).toBeInTheDocument()
  })

  it("displays transaction authors", () => {
    render(<TransactionList transactions={mockTransactions} />)
    expect(screen.getByText("Roy Cash")).toBeInTheDocument()
    expect(screen.getByText("Jonathan Smart")).toBeInTheDocument()
  })

  it("displays transaction amounts", () => {
    render(<TransactionList transactions={mockTransactions} />)
    expect(screen.getByText(/USD 600.00/)).toBeInTheDocument()
    expect(screen.getByText(/USD 100.00/)).toBeInTheDocument()
  })

  it("renders Filter button", () => {
    render(<TransactionList transactions={mockTransactions} />)
    expect(screen.getByRole("button", { name: /Filter/ })).toBeInTheDocument()
  })

  it("renders Export list button", () => {
    render(<TransactionList transactions={mockTransactions} />)
    expect(screen.getByRole("button", { name: /Export list/ })).toBeInTheDocument()
  })

  it("calls onFilter when Filter button is clicked", async () => {
    const handleFilter = vi.fn()
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onFilter={handleFilter} />)

    const filterButton = screen.getByRole("button", { name: /Filter/ })
    await user.click(filterButton)

    expect(handleFilter).toHaveBeenCalledOnce()
  })

  it("calls onExport when Export button is clicked", async () => {
    const handleExport = vi.fn()
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onExport={handleExport} />)

    const exportButton = screen.getByRole("button", { name: /Export list/ })
    await user.click(exportButton)

    expect(handleExport).toHaveBeenCalledOnce()
  })

  it("renders empty state with no transactions", () => {
    render(<TransactionList transactions={[]} />)
    expect(screen.getByText("0 Transactions")).toBeInTheDocument()
  })
})
