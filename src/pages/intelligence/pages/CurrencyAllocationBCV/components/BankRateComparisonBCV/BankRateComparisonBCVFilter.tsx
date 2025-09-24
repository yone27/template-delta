import { getBankRateComparisonBCV } from "@/store/slices/currencyAllocationBCV/bankRateComparisonBCVSlice/thunks";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { useRef } from "react";
import { MULTI_MONTH_MAX_DATE, MULTI_MONTH_MIN_DATE } from "../utils/helpers";
import { getBankingEntitiesComparisonBCV } from "@/store/slices/currencyAllocationBCV/thunks";
import { captureAndDownload } from "../utils/captureAndDownload";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";

interface Props {
    isLoading?: boolean;
    refCard: React.RefObject<HTMLDivElement>;
}

export const BankRateComparisonBCVFilter: React.FC<Props> = ({ isLoading = false, refCard }) => {
    const dispatch = useAppDispatch();
    const { bankRateComparisonBCVFilter, bankRateComparisonBCVBankingEntities } = useAppSelector(state => state.currencyAllocationBCV);
    const hasTouchedBanksRef = useRef(false);
    const lastRangeKeyRef = useRef<string | null>(JSON.stringify(bankRateComparisonBCVFilter.monthRanges));

    const formik = useFormik({
        initialValues: bankRateComparisonBCVFilter,
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            const rangeKey = JSON.stringify(values.monthRanges);
            let filteredBankingEntities: any = values.bankingEntities;

            if (lastRangeKeyRef.current !== rangeKey) {
                filteredBankingEntities = await custonFunctionDate(values);

                const newValues = {
                    ...values,
                    bankingEntities: filteredBankingEntities,
                };

                dispatch(getBankRateComparisonBCV(newValues));
            } else {
                const newValues = {
                    ...values,
                    bankingEntities: filteredBankingEntities,
                };

                dispatch(getBankRateComparisonBCV(newValues));
            }
            lastRangeKeyRef.current = JSON.stringify(values.monthRanges);
        }
    });

    const custonFunctionDate = async (values: typeof bankRateComparisonBCVFilter) => {
        const banks: any = await dispatch(getBankingEntitiesComparisonBCV({
            monthRanges: values.monthRanges,
            transactionType: values.transactionType,
            personType: values.personType
        }));

        return banks.payload.map((item: any) => Number(item.bankingEntityId));
    };

    const handleBanksChange = () => {
        if (!hasTouchedBanksRef.current) hasTouchedBanksRef.current = true;
    };

    const bankingEntities = bankRateComparisonBCVBankingEntities?.map((item: any) => ({ value: Number(item.bankingEntityId), label: item.bankingEntity }));

    const handleMemeDownload = async () => {
        if (!refCard.current) return;
        
        captureAndDownload({
            element: refCard.current,
            fileNameBase:
                "Comparación_de_asignaciones_de_divisas_por_mesa_de_cambio_e_intervención_cambiaria",
            renderDelayMs: 1000,
            isExpandTables: true
        });
    }

    return (
        <ChartFilterStandart
            isCurrency={false}
            isPersonType={true}
            isReload={true}
            isReset={false}
            isDonwload={false}
            isCalendar={false}
            isDownloadFiles={true}
            isMultiMonthSelector={true}
            multiMonthVariant="multiMonth-b"
            multiMonthMinDate={MULTI_MONTH_MIN_DATE}
            multiMonthMaxDate={MULTI_MONTH_MAX_DATE}
            isBankEntities={true}
            bankingEntities={bankingEntities}
            onChangeBankingEntities={handleBanksChange}
            formik={formik}
            initialValues={formik.initialValues}
            isLoading={isLoading}
            loadingButton={isLoading}
            itemsDownload={[
                {
                    idTransaction: "",
                    name: "Imagen",
                    value: '1',
                    downloadFile: () => handleMemeDownload()
                }
            ]}
        />
    );
}; 