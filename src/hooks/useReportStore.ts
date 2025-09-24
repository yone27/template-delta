import { useDispatch } from "react-redux";
import { onClearUserErrorMessage } from "../store/slices/users/userSlice";
import { useAppSelector } from "../store/slices/hooks/hookStore";
import { setReportCardFavorite, setReportEconomicCardFavorite } from "../store";

export interface ParamsReportsProps {
  top?: any,
  bankingEntityId?: string,
  transactionType?: number,
  personTypeId?: any,
  currencyId?: number,
  agreementTypeId?: any,
  from?: string,
  to?: string,
}

export const useReportStore = () => {
  const dispatch = useDispatch();
  const { reportCards, reportEconomicCard } = useAppSelector((state) => state.reports);

  const reportCardFavorite = async (id : string) => {
    try {
      const newReportsCardsFavorite = reportCards.map(card => id === card.title ? {...card, status: !card.status} : card)
      dispatch(setReportCardFavorite(newReportsCardsFavorite));

    } catch ({ response }: any) {
      setTimeout(() => {
        dispatch(onClearUserErrorMessage());
      }, 10);
      return response.data;
    }
  };
  
  const reportEconomicCardFavorite = async (id : string) => {
    try {
      const newReportsCardsFavorite = reportEconomicCard.map(card => id === card.title ? {...card, status: !card.status} : card)
      dispatch(setReportEconomicCardFavorite(newReportsCardsFavorite));

    } catch ({ response }: any) {
      setTimeout(() => {
        dispatch(onClearUserErrorMessage());
      }, 10);
      return response.data;
    }
  };


  return {
    //propiedades
    reportCards,
    reportEconomicCard,
    //metodos
    reportCardFavorite,
    reportEconomicCardFavorite
  };
};
