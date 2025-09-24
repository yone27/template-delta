import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { getCurrencyLayerInterventionComparisonBCV } from "@/store/slices/currencyAllocationBCV/currencyLayerInterventionComparisonBCV/thunks";
import { MULTI_MONTH_MAX_DATE, MULTI_MONTH_MIN_DATE } from "../utils/helpers";
import { useRef } from "react";
import { captureAndDownload } from "../utils/captureAndDownload";
import { convertTitleToFileName } from "@/helpers";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";

interface Props {
    title: string;
    isLoading?: boolean;
    refCard: React.RefObject<HTMLDivElement>;
}

export const CurrencyLayerInterventionComparisonBCVFilter: React.FC<Props> = ({ title, isLoading = false, refCard }) => {
    const dispatch = useAppDispatch();
    const { currencyLayerInterventionComparisonBCVFilter, currencyLayerInterventionComparisonBCVBankingEntities } = useAppSelector(state => state.currencyAllocationBCV);
    const hasTouchedBanksRef = useRef(false);

    const formik = useFormik({
        initialValues: currencyLayerInterventionComparisonBCVFilter,
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            dispatch(getCurrencyLayerInterventionComparisonBCV(values));
        }
    });

    const handleBanksChange = () => {
        if (!hasTouchedBanksRef.current) hasTouchedBanksRef.current = true;
    };

    const bankingEntities = currencyLayerInterventionComparisonBCVBankingEntities?.map((item: any) => ({ value: Number(item.bankingEntityId), label: item.bankingEntity }));

    const handleMemeDownload = async () => {
        if (!refCard.current) return;
        
        captureAndDownload({
            element: refCard.current,
            fileNameBase: convertTitleToFileName(title),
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
            multiMonthMinDate={MULTI_MONTH_MIN_DATE}
            multiMonthMaxDate={MULTI_MONTH_MAX_DATE}
            multiMonthVariant="multiMonth-b"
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