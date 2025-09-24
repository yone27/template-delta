import { Api } from '@/api';
import { ParamsCurrencyAssignmentProps } from '@/Entities/Commons/CurrencyAssignmentEntities';
import { useCallback } from 'react';
import {
    clearCurrencyAssignment,
    setCount,
    setData,
    setError,
    setLoading,
    setViewCurrencyAssignment
} from '../store/slices/currencyAssignmentCsv/currencyAssignmentCsvSlice';
import { useAppDispatch, useAppSelector } from '../store/slices/hooks/hookStore';

interface DownloadCSVParams {
    id: string;
    fileName: string;
}

export const useCurrencyAssignmentCsvStore = () => {
    const dispatch = useAppDispatch();
    const { data, count, viewCurrencyAssignment, loading, error } = useAppSelector(
        (state) => state.currencyAssignmentCsv
    );

    const getCurrencyAssignment = useCallback(async (params: ParamsCurrencyAssignmentProps) => {
        try {
            dispatch(setLoading(true));
            const response = await Api.get('/dashboard/currency-allocation/list-files', { params });
            dispatch(setData(response.data.data));
            dispatch(setCount(response.data.count));
            dispatch(setLoading(false));
        } catch (error) {
            dispatch(setError('Error al obtener las asignaciones de divisas'));
            dispatch(setLoading(false));
        }
    }, [dispatch]);

    const uploadCurrencyAssignment = useCallback(async (
        file: File,
        transactionTypeId: string,
        forceReplace?: string,
        interventionMedium?: string
    ) => {
        try {
            dispatch(setLoading(true));
            const formData = new FormData();
            formData.append('file', file);
            formData.append('transactionTypeId', transactionTypeId);
            if (forceReplace !== undefined) {
                formData.append('forceReplace', forceReplace.toString());
            }
            if (interventionMedium) {
                formData.append('interventionMedium', interventionMedium);
            }
            const response = await Api.post('/dashboard/currency-allocation/upload-csv', formData);
            dispatch(setLoading(false));

            return response
        } catch ({ response }: any) {
            dispatch(setError('Error al subir el archivo de asignación de divisas'));
            dispatch(setLoading(false));
            return response
        }
    }, [dispatch]);

    const updateCurrencyAssignment = useCallback(async (id: string, data: any) => {
        try {
            dispatch(setLoading(true));
            const response = await Api.put(`/currency-assignment/${id}`, data);
            dispatch(setViewCurrencyAssignment(response.data));
            dispatch(setLoading(false));
        } catch (error) {
            dispatch(setError('Error al actualizar la asignación de divisas'));
            dispatch(setLoading(false));
        }
    }, [dispatch]);

    const downloadCurrencyAssignmentCSV = useCallback(async (params: DownloadCSVParams) => {
        try {
            dispatch(setLoading(true));
            const response = await Api.get(`/dashboard/currency-allocation/download-csv/${params.id}`, {
                responseType: 'blob'
            });

            // Crear un enlace temporal para descargar el archivo
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', params.fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            dispatch(setLoading(false));
        } catch (error) {
            dispatch(setError('Error al descargar el archivo Csv'));
            dispatch(setLoading(false));
        }
    }, [dispatch]);

    return {
        data,
        count,
        viewCurrencyAssignment,
        loading,
        error,
        getCurrencyAssignment,
        uploadCurrencyAssignment,
        updateCurrencyAssignment,
        downloadCurrencyAssignmentCSV,
        clearCurrencyAssignment: () => dispatch(clearCurrencyAssignment())
    };
}; 