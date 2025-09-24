import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TransactionType {
    descripcion: string;
}

interface CurrencyAssignmentFile {
    id: string;
    fileName: string;
    fileUploadDate: string;
    transactionTypeId: string;
    createdAt: string;
    updatedAt: string;
    fileHash: string;
    interventionMedium: string;
    fecha_creacion: string;
    fecha_actualizacion: string;
    transactionType: TransactionType;
}

interface CurrencyAssignmentState {
    data: CurrencyAssignmentFile[];
    count: number;
    viewCurrencyAssignment: CurrencyAssignmentFile | null;
    loading: boolean;
    error: string | null;
}

const initialState: CurrencyAssignmentState = {
    data: [],
    count: 0,
    viewCurrencyAssignment: null,
    loading: false,
    error: null
};

export const currencyAssignmentCsvSlice = createSlice({
    name: 'currencyAssignmentCsv',
    initialState,
    reducers: {
        setData: (state, action: PayloadAction<CurrencyAssignmentFile[]>) => {
            state.data = action.payload;
        },
        setCount: (state, action: PayloadAction<number>) => {
            state.count = action.payload;
        },
        setViewCurrencyAssignment: (state, action: PayloadAction<CurrencyAssignmentFile>) => {
            state.viewCurrencyAssignment = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        clearCurrencyAssignment: (state) => {
            state.data = [];
            state.count = 0;
            state.viewCurrencyAssignment = null;
            state.loading = false;
            state.error = null;
        }
    }
});

export const {
    setData,
    setCount,
    setViewCurrencyAssignment,
    setLoading,
    setError,
    clearCurrencyAssignment
} = currencyAssignmentCsvSlice.actions;