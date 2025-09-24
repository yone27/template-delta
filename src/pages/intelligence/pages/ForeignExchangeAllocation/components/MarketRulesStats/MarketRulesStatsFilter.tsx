import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";
import { getMarketRulesStats } from "@/store/slices/currencyAllocation/marketRulesStats/thunks";

interface Props {
    isLoading?: boolean;
}

export const MarketRulesStatsFilter: React.FC<Props> = ({ isLoading = false }) => {
    const dispatch = useAppDispatch();
    const { marketRulesStatsFilter } = useAppSelector(state => state.currencyAllocation);

    const formik = useFormik({
        initialValues: marketRulesStatsFilter,
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            dispatch(getMarketRulesStats(values));
        }
    });

    return (
        <ChartFilterStandart
            isCurrency={false}
            isPersonType={true}
            isReload={true}
            isReset={false}
            isDonwload={false}
            isCalendar={true}
            isDownloadFiles={false}
            formik={formik}
            initialValues={formik.initialValues}
            isLoading={isLoading}
            loadingButton={isLoading}
            widthGeneral={"auto"}
        />
    );
}; 