export interface StatusTypeEntities {
  statusId: string;
  status: string;
  description: string;
  statusTypeId: string;
  statusType: {
    statusTypeId: string;
    description: string;
  };
}
