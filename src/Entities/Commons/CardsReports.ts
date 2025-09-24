import { IconType } from "react-icons";

export interface ICardsReports {
    iconPrimary?: IconType;
    iconSecondary: string;
    title: string;
    description: string;
    link: string;
    status: boolean;
    id: number;
}