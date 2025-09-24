import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { getCurrencyAllocationComparisonBCV } from "@/store/slices/currencyAllocationBCV/currencyAllocationComparisonBCV/thunks";
import { MULTI_MONTH_MAX_DATE, MULTI_MONTH_MIN_DATE } from "../utils/helpers";
import { captureAndDownload } from "../utils/captureAndDownload";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";

interface Props {
    isLoading?: boolean;
    refCard: React.RefObject<HTMLDivElement>;
}

export const CurrencyAllocationComparisonBCVFilter: React.FC<Props> = ({ isLoading = false, refCard }) => {
    const dispatch = useAppDispatch();
    const { currencyAllocationComparisonBCVFilter } = useAppSelector(state => state.currencyAllocationBCV);

    const formik = useFormik({
        initialValues: currencyAllocationComparisonBCVFilter,
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            dispatch(getCurrencyAllocationComparisonBCV(values));
        }
    });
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