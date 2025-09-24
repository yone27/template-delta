export interface ObservationEntities {
  description: string;
  date?: string;
  periodEndDate?: string;
  month?: string;
  year?: string;
  bankingEntity?: string;
  bankingEntityTypeId: string;
  bankingEntityType?: string;
  observationClassifications?: [];
  bankingEntityId: string;
  userId: string;
  rif?: string;
  statusId?: string;
  status?: any;
  action?: any;
}
