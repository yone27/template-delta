import { getEconomicActivity, getEconomicActivityList } from "@/store/slices/currencyAllocation/economicActivity/thunks";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import { useFormik } from "formik";
import { ChartFilterStandart } from "@/shared/components/ChartFilterStandart/ChartFilterStandart";
import moment from "moment";
import { useRef } from "react";

interface Props {
    isLoading?: boolean;
}

export const EconomicActivityFilter: React.FC<Props> = ({ isLoading = false }) => {
    const dispatch = useAppDispatch();
    const { economicActivityFilter, economicActivityList } = useAppSelector(state => state.currencyAllocation);
    const hasTouchedEconomicActivitiesRef = useRef(false);

    const formik = useFormik({
        initialValues: economicActivityFilter,
        enableReinitialize: true,
        onSubmit: async (values: any) => {
            const filteredEconomicActivities = await custonFunctionDate(values);

            const newValues = {
                ...values,
                economicActivityList: filteredEconomicActivities,
            };

            dispatch(getEconomicActivity(newValues));
        }
    });

    const custonFunctionDate = async (values: typeof economicActivityFilter) => {
        const response: any = await dispatch(getEconomicActivityList({
            from: moment(values.from).format('YYYY-MM-DD'),
            to: moment(values.to).format('YYYY-MM-DD'),
            transactionType: Number(values.transactionType),
            personType: values.personType
        }));
    
        // Acceder a la propiedad economicActivities de la respuesta
        const validEconomicActivities = response.payload?.economicActivities || [];
        const currentSelectedActivities = formik.values.economicActivityList || [];
    
        // Si el usuario nunca tocó las actividades económicas, devolver todas las actividades válidas
        if (!hasTouchedEconomicActivitiesRef.current) {
            return validEconomicActivities;
        }
    
        // Si el usuario ha tocado las actividades económicas, filtrar solo las seleccionadas que existen en la nueva lista
        return currentSelectedActivities.filter((activity: string) => validEconomicActivities.includes(activity));
    }; 

    const handleEconomicActivitiesChange = () => {
        if (!hasTouchedEconomicActivitiesRef.current) hasTouchedEconomicActivitiesRef.current = true;
    };

    return (
        <ChartFilterStandart
            isCurrency={false}
            isPersonType={true}
            isEconomicActivity={true}
            isLayerFilter={true}
            economicActivities={economicActivityList?.map((item: any) => ({ value: item, label: item }))}
            onChangeEconomicActivities={handleEconomicActivitiesChange}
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