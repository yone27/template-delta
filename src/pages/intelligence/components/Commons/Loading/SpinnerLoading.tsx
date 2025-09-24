import { Center, SimpleGrid, Spinner, Text } from '@chakra-ui/react'

interface SpinnerLoadingProps { 
    minHeight?: string;
    minWidth?: string;
    text?: string;
    padding?: string;
}

export const SpinnerLoading = ( props: SpinnerLoadingProps) => {
    const { minHeight, text, minWidth, padding } = props;
    return (
    <SimpleGrid padding={padding} columns={1} width={'100%'} minHeight={minHeight} minWidth={minWidth} >
        <Center display={'flex'} flexDirection={'column'}>
            <Spinner
                thickness='4px'
                speed='1s'
                emptyColor='gray.200'
                color='sudebanColor.500'
                size='xl'
            />
        <Text mt={2}>
            {text ? text : 'Cargando...'}
        </Text>
        </Center>
    </SimpleGrid>
    )
}
