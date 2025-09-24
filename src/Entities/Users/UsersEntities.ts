import { ProfilesEntities } from "..";
import { BanksEntities } from "../../pages/intelligence/pages/Banks/components/BanksEntities";


export interface UsersEntities {
    username?: string;
    profileId?: string
    bankingEntity?: BanksEntities;
    bankingEntityId?: string;
    phone?: string;
    phoneList?: string;
    email?: string;
    firstName?: string;
    secondName?: string;
    lastName?: string;
    secondLastName?: string;
    document?: string;
    documentType?: string;
    profile?: ProfilesEntities;
    statusId?: string;
    id?: string;
    isActiveOtp?: boolean;
}