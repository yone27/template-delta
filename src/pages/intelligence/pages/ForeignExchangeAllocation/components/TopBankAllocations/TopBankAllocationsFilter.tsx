import { getTopBankAllocation } from "@/store/slices/currencyAllocation/topBankAllocations/thunks";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";

interface Props {
    isLoading?: boolean;
}

export const TopBankAllocationsFilter: React.FC<Props> = ({ isLoading = false }) => {
    const dispatch = useAppDispatch();
    const { topBankAllocationsFilter } = useAppSelector(state => state.currencyAllocation);

    const formik = useFormik({
        initialValues: topBankAllocationsFilter,
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            dispatch(getTopBankAllocation(values));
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
