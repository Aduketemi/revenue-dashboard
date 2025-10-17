"use client"

interface BalanceCardProps {
  balance: number
  onWithdraw?: () => void
}

export default function BalanceCard({ balance, onWithdraw }: BalanceCardProps) {
  return (
    <div className="bg-white rounded-lg p-8 shadow-sm">
      <h3 className="text-gray-400 text-sm">Available Balance</h3>
      <div className="flex items-end gap-4">
        <div className="text-4xl font-bold">
          USD {balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <button
          onClick={onWithdraw}
          className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition"
        >
          Withdraw
        </button>
      </div>
    </div>
  )
}
