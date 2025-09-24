import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";
import { getComplianceStats } from "@/store/slices/currencyAllocation/complianceStats";

interface Props {
    isLoading?: boolean;
}

export const ComplianceStatsFilter: React.FC<Props> = ({ isLoading = false }) => {
    const dispatch = useAppDispatch();
    const { complianceByStatsFilter } = useAppSelector(state => state.currencyAllocation);

    const formik = useFormik({
        initialValues: {
            ...complianceByStatsFilter,
            hasImports: complianceByStatsFilter.hasImports === undefined ? "" : complianceByStatsFilter.hasImports === true ? "yes" : "no",
            hasTaxDebt: complianceByStatsFilter.hasTaxDebt === undefined ? "" : complianceByStatsFilter.hasTaxDebt === true ? "yes" : "no",
            amountGreaterThan1000: complianceByStatsFilter.amountGreaterThan1000 === undefined ? "" : complianceByStatsFilter.amountGreaterThan1000 === true ? "greater" : "less"
        },
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            const baseParams = {
                ...values,
                hasImports: values.hasImports === "yes" ? true : values.hasImports === "no" ? false : undefined,
                hasTaxDebt: values.hasTaxDebt === "yes" ? true : values.hasTaxDebt === "no" ? false : undefined,
                amountGreaterThan1000: values.amountGreaterThan1000 === "greater" ? true : values.amountGreaterThan1000 === "less" ? false : undefined,
            };

            // Llamada a getComplianceStats sin limit y offset
            dispatch(getComplianceStats(baseParams));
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
            isImport={true}
            isSeniatDebt={true}
            isAmount={true}
            formik={formik}
            initialValues={formik.initialValues}
            isLoading={isLoading}
            loadingButton={isLoading}
            widthGeneral={"auto"}
        />
    );
};
