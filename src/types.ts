export type TxType = 'income' | 'outcome'

export type Transaction = {
  id: string
  amount: number
  label: string
  category: string
  date: string // ISO string
  type: TxType
}

