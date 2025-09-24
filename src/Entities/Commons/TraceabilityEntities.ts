export interface TraceabilityEntities {
  trazabilityId: string;
  date: string;
  userId?: string;
  profileId: string;
  moduleId: string;
  actionDetail: string;
  ipAddress: string;
  parentModule: string;
  childModule: string;
  profile: {
    profileId: string;
    profile: string;
  };
  module: {
    description: string;
    parent: number;
    parentModule: {
      moduleId: string;
      description: string;
    };
  };
  user: {
    username: string;
    firstName: string;
    lastName: string;
  };
}
