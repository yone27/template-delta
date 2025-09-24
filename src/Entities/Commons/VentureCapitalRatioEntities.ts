export interface VentureCapitalRatioEntities {
  indicatorReportId: string
  periodEndDate?: string
  amount: string
  indicatorId: string
  moduleDetailId: string
  bankingEntityId: string
  createdDate: string
  updatedDate: string
  indicators: Indicators
  bankingEntity: BankingEntity
  bankingEntityAka?: string
  from?: string
  to?: string
  userId?: string | null
  status?: any
  action?: any
}


interface Indicators {
  indicatorId: string
  description: string
}
interface BankingEntity {
  bankingEntityId: string
  bankingEntity: string
}
