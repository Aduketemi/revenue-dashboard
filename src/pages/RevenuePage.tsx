import BalanceCard from "../components/BalanceCard"
import RevenueChart from "../components/RevenueChart"
import MetricsPanel from "../components/MetricsPanel"
import TransactionList from "../components/TransactionList"
import { useApi } from "../hooks/useApi"
import { Transaction, UserData, WalletData } from "../models/data"

interface RevenuePageProps {
  onFilterClick?: () => void
}

export default function RevenuePage({ onFilterClick }: RevenuePageProps) {
  const { data: userData } = useApi<UserData>("/user")
  const { data: walletData } = useApi<WalletData>("/wallet")
  const { data: transactionsData } = useApi<Transaction[]>("/transactions")

  const chartData = [
    { date: "Apr 1, 2022", value: 45000 },
    { date: "Apr 5, 2022", value: 65000 },
    { date: "Apr 10, 2022", value: 55000 },
    { date: "Apr 15, 2022", value: 75000 },
    { date: "Apr 20, 2022", value: 60000 },
    { date: "Apr 25, 2022", value: 70000 },
    { date: "Apr 30, 2022", value: 50000 },
  ]

  const metrics = [
    { label: "Ledger Balance", value: walletData?.ledger_balance || 0 },
    { label: "Total Payout", value: walletData?.total_payout || 55080 },
    { label: "Total Revenue", value: walletData?.total_revenue || 175580 },
    { label: "Pending Payout", value: walletData?.pending_payout || 0 },
  ]

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2">
          <BalanceCard balance={userData?.balance || 120500} />
          <RevenueChart data={chartData} />
        </div>
        <div>
          <MetricsPanel metrics={metrics} />
        </div>
      </div>
      <TransactionList transactions={transactionsData || []} onFilter={onFilterClick} />
    </div>
  )
}
