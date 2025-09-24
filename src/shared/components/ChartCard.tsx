import {
  Card,
  CardBody,
  Grid,
  GridItem,
  IconButton,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  Tooltip,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import "./ChartCard.css"
import { useAppDispatch } from "@/store/slices/hooks/hookStore";
import useDevice from "@/hooks/useDevice";

interface ChartCardProps {
  titleCard?: string;
  titleCardMarginLeft?: string;
  titleCardMarginTop?: string;
  chartPage?: JSX.Element;
  isPayType?: boolean;
  isPdf?: boolean;
  showFilterCruces?: boolean;
  isMoneyType?: boolean;
  height?: string;
  width?: string;
  bg?: string;
  isScroll?: boolean;
  download?: boolean;
  downloadTitle?: boolean;
  marginBottomBody?: string;
  downloadParamsAndMethod?: {
    callMethod: any,
    params: any,
    loadingMethod: boolean,
    data: any[],
  }
  refCard?: any
  customLegend?: any
  customClass?: string
  paddingBody?: string,
  marginBody?: string,
  minHeight?: string,
  colorTitleCard?: string,
  shadow?: string,
  flex?: number,
  customFlexFilter?: number,
  paymentType?: boolean,
  typePerson?: boolean
  participations?: boolean
  isTypeTransferVolumen?: boolean
}

export const ChartCard = (props: ChartCardProps) => {
  const gridItemRef = useRef<HTMLDivElement | null>(null);
  const {
    downloadParamsAndMethod,
    refCard,
    customClass,
    paddingBody,
    marginBody,
    titleCardMarginLeft,
    titleCardMarginTop,
    minHeight,
    flex,
    isPdf,
    width,
    shadow,
    colorTitleCard
  } = props;
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const { isMobile, isTablet } = useDevice();
  useEffect(() => {
    if (gridItemRef.current) {
      const flexDirection = window
        .getComputedStyle(gridItemRef.current.parentNode as Element)
        .getPropertyValue("flex-direction");
      if (flexDirection === "column") {
        gridItemRef.current.style.marginBottom = "15px";
      }
    }
  }, []);

  const scrollStyle = {
    "&::-webkit-scrollbar": {
      width: "6px",
      height: "6px",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#CBD5E0",
      borderRadius: "8px",
    },
  };

  return (
    <Card
      borderRadius={isPdf ? "0px" : "16px"}
      overflow="hidden"
      shadow={isPdf ? 'none' : shadow ? shadow : undefined}
      style={{
        overflowX: props.isScroll ? "auto" : "hidden",
        overflowY: props.isScroll ? "auto" : "hidden",
        background: props.bg,
      }}
      width={isPdf ? '620px' : width ? width : ''}
      css={props.isScroll ? scrollStyle : ""}
      className={isPdf ? 'removeScroll' : ''}
      height={props.height}
      minHeight={minHeight}
      flex={flex}
    >
      <Grid m={isPdf ? "0px" : "16px"} display="flex" flexDirection={(isTablet && !props.downloadTitle) || isMobile ? 'column' : 'row'} alignItems="center" justifyContent="center">
        {
          props.titleCard &&
          <GridItem
            style={{
              gridColumnStart: 1,
              gridColumnEnd: isMobile ? 6 : 5
            }}
            flex={1}
            mb={isPdf ? "0px" : isTablet ? '8px' : "0px"}
            width={"100%"}
            pr={isPdf ? "0x" : "10px"}
          >
            <Text
              style={{
                color: isPdf ? "white" : colorTitleCard ? colorTitleCard : "var(--gray-600, #4A5568)",
                fontFamily: "Roboto",
                fontSize: "16px",
                fontStyle: "normal",
                background: isPdf ? "#00568E" : "transparent",
                padding: isPdf ? "5px 10px" : "0px",
                fontWeight: 700,
                lineHeight: isPdf ? "5px" : "20px",
                height: isPdf ? "30px" : "auto",
                textAlign: isMobile || isTablet ? 'center' : 'start',
                marginLeft: isPdf ? '0px' : titleCardMarginLeft ? titleCardMarginLeft : '0px',
                marginTop: isPdf ? '0px' : titleCardMarginTop ? titleCardMarginTop : '0px',
              }}
            >
              {props.titleCard}
            </Text>
          </GridItem>
        }
        {
          props.downloadTitle &&
          <GridItem
            style={{
              gridColumnStart: 6,
              gridColumnEnd: 6,
              display: 'flex',
              justifyContent: 'flex-end',
              marginRight: 10,
              marginTop: '-12px'
            }}
          >
            {/* Download Button */}
            <Menu>
              <Tooltip label={'Descargar'} placement="bottom" bg={'#00568E'}>
                <MenuButton
                  isLoading={downloadParamsAndMethod?.loadingMethod || loading}
                  isDisabled={!downloadParamsAndMethod?.data.length}
                  className="btn-download-white"
                  aria-label="download"
                  color={'#00568E'}
                  colorScheme={'#00568E'}
                  as={IconButton}
                  icon={<Image
                    src="/intelligence/download.svg"
                    alt="Background"
                    objectFit="cover"
                  />}
                  w={'48px'}
                  h={'48px'}
                  mb={'-24px'}
                  bg={'none'}
                  css={{
                    ':hover': {
                      background: 'var(--chakra-colors-gray-200)'
                    }
                  }}>
                </MenuButton>
              </Tooltip>
              <MenuList>
                <MenuItem onClick={() => {
                  if (downloadParamsAndMethod) {
                    dispatch(downloadParamsAndMethod.callMethod[0]({
                      ...downloadParamsAndMethod.params,
                      setLoadingButton: setLoading
                    }))
                  }
                }}>Excel</MenuItem>
                <MenuItem onClick={() => {
                  if (downloadParamsAndMethod) {
                    dispatch(downloadParamsAndMethod.callMethod[1]({
                      ...downloadParamsAndMethod.params,
                      setLoadingButton: setLoading
                    }))
                  }
                }}>Csv</MenuItem>
              </MenuList>
            </Menu>
          </GridItem>
        }
      </Grid>
      <CardBody
        mb={props.marginBottomBody ? props.marginBottomBody : "16px"}
        ref={refCard}
        p={isPdf ? '0px' : paddingBody ? paddingBody : isMobile || isTablet ? "0.1em" : "2em"}
        className={customClass}
        margin={marginBody ? marginBody : isMobile || isTablet ? '18px' : '0px'}
      >
        {props.chartPage}
      </CardBody>
    </Card>
  );
};
