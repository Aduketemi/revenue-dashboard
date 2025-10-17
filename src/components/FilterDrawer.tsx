"use client"

import { useState } from "react"
import { X } from "lucide-react"
import MultiSelectDropdown from "./MultiSelectDropdown"

interface FilterDrawerProps {
  isOpen: boolean
  onClose: () => void
}

const TRANSACTION_TYPES = [
    { id: "store", label: "Store Transactions" },
    { id: "tips", label: "Get Tipped" },
    { id: "withdrawals", label: "Withdrawals" },
    { id: "chargebacks", label: "Chargebacks" },
    { id: "cashbacks", label: "Cashbacks" },
    { id: "referral", label: "Refer & Earn" },
]

const TRANSACTION_STATUSES = [
    { id: "successful", label: "Successful" },
    { id: "pending", label: "Pending" },
    { id: "failed", label: "Failed" },
]

export default function FilterDrawer({ isOpen, onClose }: FilterDrawerProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("today")
  const [startDate, setStartDate] = useState("2025-07-17")
  const [endDate, setEndDate] = useState("2025-08-17")
   const [selectedTransactionTypes, setSelectedTransactionTypes] = useState<string[]>([
    "store",
    "tips",
    "withdrawals",
    "chargebacks",
    "cashbacks",
    "referral",
  ])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(["successful", "pending", "failed"])

  const handleApply = () => {
    console.log("Filters applied:", {
      period: selectedPeriod,
      startDate,
      endDate,
      transactionTypes: selectedTransactionTypes,
      statuses: selectedStatuses,
    })
    onClose()
  }

  const handleClear = () => {
    setSelectedPeriod("today")
    setStartDate("2025-7-17")
    setEndDate("2025-8-17")
    setSelectedTransactionTypes(["store", "tips", "withdrawals", "chargebacks", "cashbacks", "referral"])
    setSelectedStatuses(["successful", "pending", "failed"])
  }

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity" onClick={onClose}></div>}

      <div
        className={`fixed right-2 top-2 bottom-2  w-2/5 bg-white shadow-2xl z-50 transition-transform duration-500 overflow-y-auto rounded-lg ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Filter</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1">
            {/* Quick Period Filters */}
            <div className="mb-6">
                <div className="flex gap-2 mb-4">
                {[
                    { id: "today", label: "Today" },
                    { id: "7days", label: "Last 7 days" },
                    { id: "month", label: "This month" },
                    { id: "3months", label: "Last 3 months" },
                ].map((period) => (
                    <button
                    key={period.id}
                    onClick={() => setSelectedPeriod(period.id)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedPeriod === period.id
                        ? "bg-gray-900 text-white"
                        : "border border-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                    >
                    {period.label}
                    </button>
                ))}
                </div>
            </div>

            {/* Date Range */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-3">Date Range</label>
                <div className="flex gap-3">
                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                </div>
            </div>

            {/* Transaction Type */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-3">Transaction Type</label>
                <MultiSelectDropdown
                options={TRANSACTION_TYPES}
                selected={selectedTransactionTypes}
                onChange={setSelectedTransactionTypes}
                placeholder="Select transaction types"
                />
            </div>

            {/* Transaction Status */}
            <div className="mb-8">
                <label className="block text-sm font-medium text-gray-900 mb-3">Transaction Status</label>
                <MultiSelectDropdown
                options={TRANSACTION_STATUSES}
                selected={selectedStatuses}
                onChange={setSelectedStatuses}
                placeholder="Select statuses"
                />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 bg-white pt-4">
            <button
              onClick={handleClear}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-[100px] text-gray-900 font-medium hover:bg-gray-50 transition-colors"
            >
              Clear
            </button>
            <button
              onClick={handleApply}
              className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-[100px] font-medium hover:bg-gray-800 transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
