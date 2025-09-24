import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { MULTI_MONTH_MAX_DATE, MULTI_MONTH_MIN_DATE } from "../utils/helpers";
import { captureAndDownload } from "../utils/captureAndDownload";
import { convertTitleToFileName } from "@/helpers";
import { getCurrencyLayerAllocation } from "@/store/slices/currencyAllocationBCV/currencyLayerAllocation/thunks";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";

interface Props {
    title: string;
    isLoading?: boolean;
    refCard: React.RefObject<HTMLDivElement>;
}

export const CurrencyLayerAllocationFilter: React.FC<Props> = ({ title, isLoading = false, refCard }) => {
    const dispatch = useAppDispatch();
    const { currencyLayerAllocationFilter } = useAppSelector(state => state.currencyAllocationBCV);

    const formik = useFormik({
        initialValues: currencyLayerAllocationFilter,
        enableReinitialize: true,
        onSubmit: async (values) => {
            dispatch(getCurrencyLayerAllocation(values));
        }
    });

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