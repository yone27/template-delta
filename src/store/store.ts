import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import rootReducer from "./rootReducer";
import { getEnv } from "../helpers";
import {
  // base
  rateBCVRTK,
  banksSlice,
  usersSlice,
  commonsSelectSlice,
  commonsSlice,
  traceabilitySlice,
  reportsSlice,
  authSlice,
  // templates
  currencyAllocationSlice,
  currencyAllocationBCVSlice,
  currencyAssignmentCsvSlice
} from "./slices";

const { VITE_APP_NODE_ENV } = getEnv();

// Configuración de persistencia para el slice darkTheme
const persistConfig = {
  key: "root", // La clave para el almacenamiento en localStorage
  storage, // Almacenamiento en localStorage
  whitelist: [""] //// Lista blanca de los slices que quieres persistir
};

// Crea un reducer persistido con la configuración de persistencia y el rootReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configura el store con el reducer persistido y el middleware para evitar la serialización
export const store = configureStore({
  reducer: {
    // base
    persist: persistedReducer,
    commons: commonsSlice.reducer,
    commonsSelect: commonsSelectSlice.reducer,
    auth: authSlice.reducer,
    users: usersSlice.reducer,
    banks: banksSlice.reducer,
    rateBCVRTK: rateBCVRTK.reducer,
    reports: reportsSlice.reducer,
    traceability: traceabilitySlice.reducer,

    // templates
    currencyAllocation: currencyAllocationSlice.reducer,
    currencyAllocationBCV: currencyAllocationBCVSlice.reducer,
    currencyAssignmentCsv: currencyAssignmentCsvSlice.reducer,
    
  }, // Usa persistedReducer en lugar de rootReducer
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    }).concat(
    rateBCVRTK.middleware,
    ),
  //Permitir devTools solo para el ambiente definido en .env
  devTools: VITE_APP_NODE_ENV === "develop"
});

// Crea el persistor para usar en el componente raíz de tu aplicación
export const persistor = persistStore(store);
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
