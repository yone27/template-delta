import { Box, Divider, Text } from "@chakra-ui/react";

interface SubtitleDivider {
    subtitle: string,
    widthText?: string,
}

export const SubtitleDivider = ( props: SubtitleDivider ) => {
    const { subtitle, widthText } = props;
    return (
        <Box
          width={'100%'}
          mt={'32px'}
          mb={'32px'}
          className="animate__animated animate__fadeIn animate__normal"
        >
          <Box mr={'24px'} display={'flex'} flexDirection={'row'} alignItems={'center'}>
            <Text variant={'titleH3'} w={widthText ? widthText :'9%'}>
              { subtitle }
            </Text>
            <Divider
              style={{
                strokeWidth: '1px',
                stroke: 'var(--gray-300, #CBD5E0)',
                border: '1px solid #CBD5E0',
                marginLeft: '7.5px'
              }}
            />
          </Box>
        </Box>
    )
}
