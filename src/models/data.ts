export interface Transaction {
  amount: number
  metadata: {
    name: string
    type: string
    email: string
    quantity: number
    country: string
    product_name: string
  }
  payment_reference: string
  status: string
  type: string
  date: string
}

export interface UserData {
  first_name: string
  last_name: string
  email: string
}

export interface WalletData {
  balance: number
  ledger_balance: number
  total_payout: number
  total_revenue: number
  pending_payout: number
}

export interface AppItem {
  id: string
  name: string
  description: string
  icon: string
}