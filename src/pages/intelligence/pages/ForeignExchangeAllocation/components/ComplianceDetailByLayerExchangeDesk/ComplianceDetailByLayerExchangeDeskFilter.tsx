import { currencyAllocationBanksType } from '@/store/slices/currencyAllocation/currencyAllocationSlice.interface';
import { getCurrencyAllocationBanks } from '@/store/slices/currencyAllocation/currencyAllocationThunks';
import { useAppDispatch, useAppSelector } from '@/store/slices/hooks/hookStore';
import { useFormik } from 'formik';
import moment from 'moment';
import { useRef } from 'react';
import { ChartFilterStandart } from '@/shared/components/ChartFilterStandart/ChartFilterStandart';
//import { captureAndDownload } from '../utils/captureAndDownload';
import { getComplianceDetailByLayerExchangeDesk } from '@/store/slices/currencyAllocation/layerDetail/thunks';
    
interface Pros {
    isLoading: boolean,
    refCard: any,
    title?: string,
}

const ComplianceDetailByLayerExchangeDeskFilter: React.FC<Pros> = ({ isLoading, refCard }) => {
    const dispatch = useAppDispatch();
    const { currencyAllocationBanks, complianceByLayerFxDeskFilter, loadingComplianceDetailByLayerExchangeDeskExcel } = useAppSelector(state => state.currencyAllocation);
    const hasTouchedBanksRef = useRef(false);

    const formik = useFormik({
        initialValues: complianceByLayerFxDeskFilter,
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            const filteredBankingEntities = await custonFunctionDate(values);
            
            const newValues = {
                ...values,
                bankingEntities: filteredBankingEntities,
            };

            dispatch(getComplianceDetailByLayerExchangeDesk(newValues));
        }
    });

    const custonFunctionDate = async (values: typeof complianceByLayerFxDeskFilter) => {
        const banks: currencyAllocationBanksType = await dispatch(getCurrencyAllocationBanks({
            from: moment(values.from).format('YYYY-MM-DD'),
            to: moment(values.to).format('YYYY-MM-DD'),
            transactionType: Number(values.transactionType),
            personType: values.personType
        }));
    
        const validBankIds = banks.map(item => Number(item.bankingEntityId));
        const currentSelectedIds = formik.values.bankingEntities;
    
        // Si el usuario nunca tocó los bancos, devolver todos los bancos válidos
        if (!hasTouchedBanksRef.current) {
            return validBankIds;
        }
    
        // Si el usuario ha tocado los bancos, filtrar solo los seleccionados que existen en la nueva lista
        return currentSelectedIds.filter((id: number) => validBankIds.includes(id));
    }; 

    console.log({ refCard })

    /*const handleMemeDownload = async () => {
        if (!refCard.current) return;
        await new Promise((r) => setTimeout(r, 1000));

        captureAndDownload({
            element: refCard.current,
            fileNameBase:
                "Detalle_cumplimiento_asignacion_divisas_por_capas_Mesa_de_cambio",
            setLoading: (loading) =>
                dispatch(setLoadingComplianceDetailByLayerExchangeDeskExcel(loading)),
        });
    };

    const handlePdfDownload = () => {
        if (!refCard.current) return;

        captureAndDownload({
            element: refCard.current,
            fileNameBase: "Detalle_cumplimiento_asignacion_divisas_por_capas_Mesa_de_cambio",
            setLoading: (loading) =>
                dispatch(setLoadingComplianceDetailByLayerExchangeDeskExcel(loading)),
            asPdf: true
        });
    };*/


    const handleBanksChange = () => {
        if (!hasTouchedBanksRef.current) hasTouchedBanksRef.current = true;
    };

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
            isBankEntities={true}
            bankingEntities={currencyAllocationBanks.map(item => ({ value: Number(item.bankingEntityId), label: item.bankingEntity }))}
            isLoading={isLoading}
           /* itemsDownload={[
                {
                    value: '1',
                    name: "Excel",
                    idTransaction: "1",
                    downloadFile: () => generateNewExcel()
                },
                {
                    value: '2',
                    name: "Imagen",
                    idTransaction: "1",
                    downloadFile: () => handleMemeDownload()
                },
                {
                    value: '3',
                    name: "Pdf",
                    idTransaction: "1",
                    downloadFile: () => handlePdfDownload()
                }
            ]}*/
            onChangeBankingEntities={handleBanksChange}
            loadingButton={loadingComplianceDetailByLayerExchangeDeskExcel || isLoading}
            widthGeneral={"auto"}
        />
    )
}

export default ComplianceDetailByLayerExchangeDeskFilter