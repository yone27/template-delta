import {
  Box,
  Flex,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle";
import { setTitleHeader, setTransactionTypeSelect } from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import ExchangeRateCurrencies from "../../components/Commons/ExchangeRateCurrencies/ExchangeRateCurrencies";
import useDevice from "@/hooks/useDevice";

export const HomePage = () => {
  useBreadcrumbTitle('Resumen')

  // Obtenemos los parámetros de navegación
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;

  const { isMobile } = useDevice();
  const { transactionTypeSelect } = useAppSelector(state => state.commonsSelect);
  const { transactionTypes } = useAppSelector(state => state.commons);
  const dispatch = useAppDispatch();

  // Si hay un transactionType en el state, lo actualizamos y luego limpiamos el state
  useEffect(() => {
    if (state?.transactionType) {
      dispatch(setTransactionTypeSelect(state.transactionType));
      navigate(location.pathname, { replace: true, state: undefined });
    }
  }, [state]);

  useEffect(() => {
    if (transactionTypes) {
      const title = "Resumen - "
      const findTransactionType = transactionTypes.find(x => x.transactionTypeId === transactionTypeSelect);

      if (findTransactionType)
        dispatch(setTitleHeader(title + findTransactionType.description))
    }
  }, [transactionTypeSelect, transactionTypes])

  return (
    <>
      <Flex
        className="animate__animated animate__fadeIn animate__normal"
        m={isMobile ? 2 : 6}
      >
        <Box display="flex" flexDirection="column" flex="1">
          <Grid
            className="animate__animated animate__fadeIn animate__normal"
            width="100%"
          >
            <GridItem marginBottom="20px">
              <ExchangeRateCurrencies />
            </GridItem>
            <GridItem marginBottom="20px">
            </GridItem>
            <GridItem>
            </GridItem>
          </Grid>
        </Box>
      </Flex>
    </>
  );
};
