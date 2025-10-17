"use client"

import { ChevronDown, Download } from "lucide-react"
import credit from '../assets/imgs/call_received.png';
import debit from '../assets/imgs/call_made.png';
import { Transaction } from "../models/data"
import EmptyState from "./EmptyState"

// interface Transaction {
//   id: string
//   title: string
//   author: string
//   amount: number
//   date: string
//   icon: string
// }

interface TransactionListProps {
  transactions: Transaction[]
  onFilter?: () => void
  onExport?: () => void
}

export default function TransactionList({ transactions, onFilter, onExport }: TransactionListProps) {
  return (
    <div className="bg-white rounded-lg p-8 shadow-sm mt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">{transactions.length} Transactions</h3>
          <p className="text-gray-600 text-sm">Your transactions for the last 7 days</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onFilter}
            className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-[100px] text-black/300 transition"
          >
            Filter <ChevronDown size={16} />
          </button>
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-[100px] text-black/300 transition"
          >
            Export list <Download size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {transactions.length > 0 ? (
        transactions.map((tx) => (
          <div
            key={tx.date}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-lg">
                <img src={tx.type === 'deposit' ? credit : debit} alt={tx.type} />
              </div>
              <div>
                <p className="font-medium">{tx.metadata?.product_name || 'Product'}</p>
                <p className="text-gray-600 text-sm">{tx.metadata?.name || 'John Doe'}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold">
                USD {tx.amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-gray-600 text-sm">{tx.date}</p>
            </div>
          </div>
        ))
        ) : (
        <div className="flex justify-center py-16">
          <EmptyState onClear={() => console.log("Clear filters")} />
        </div>
      )}
      </div>
    </div>
  )
}
