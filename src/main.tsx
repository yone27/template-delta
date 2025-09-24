import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./store";
import { App } from "./App";
import { BusinessIntelligenceLayout } from "./shared/layout/BusinessIntelligenceLayout";
import { ChakraProvider } from "@chakra-ui/react";
import theme from './themes/Theme';

ReactDOM.createRoot(document.getElementById("root")!).render(
  // <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
        <ChakraProvider theme={theme}>
          <BusinessIntelligenceLayout>
            <App />
          </BusinessIntelligenceLayout>
        </ChakraProvider>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  // </React.StrictMode>
);
