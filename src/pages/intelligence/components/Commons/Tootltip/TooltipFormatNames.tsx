import { Text, Tooltip } from '@chakra-ui/react';

export const TooltipFormatNames = (
  name: string,
  colorText?: string,
  variantText?: string,
  numberOfLines?: number,
  fontSize?: string,
  padding?: number,
  fontWeight?: string,
  my?: string,
  ml?: string,
  lineHeight?: string,
  height?: string,
  textAlign?: any,
  pr?: any,
  mt?: any,
) => {
  return (
    <Tooltip
      id="tooltipCharts"
      placement="top"
      label={
        name
      }
    >
      <Text
        fontSize={fontSize ? fontSize : ''}
        cursor={'pointer'}
        alignContent={'center'}
        noOfLines={numberOfLines ? numberOfLines : 2}
        color={colorText ? colorText : ''}
        variant={variantText ? variantText : ''}
        p={padding}
        my={my}
        ml={ml}
        pr={pr}
        mt={mt}
        lineHeight={lineHeight}
        height={height}
        fontWeight={fontWeight ? fontWeight : ''}
        textAlign={textAlign ? textAlign : 'center'}
      >
        {name}
      </Text>
    </Tooltip>
  )
}
