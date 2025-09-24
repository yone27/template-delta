import { Box, Button, SimpleGrid, Text } from "@chakra-ui/react"
import { IconType } from "react-icons"

interface ButtonCrudProps {
    navigateTo: () => void,
    IconButton: IconType
    buttonText: string,
    w?: string,
}

export const CrudButton = ( props: ButtonCrudProps ) => {
    const { navigateTo, IconButton, buttonText , w } = props;
    return (
        <Button
            variant="action"
            onClick={navigateTo}
            style={{
                width: w || '190px',
                height: '40px',
                padding: '0px 24px',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px',
                flexShrink: 0,
            }}
            css={{
                ':hover': {
                  background: '#1A73AD'
                }
            }}
        >
            <SimpleGrid columns={2} display={'flex'}>
            <Box display={'flex'} mr={'8px'} mt={0.5}>
                <IconButton />
            </Box>
            <Box display={'flex'}>
                <Text style={{
                    display: 'flex',
                    fontFamily: 'Roboto',
                    fontSize: '16px',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    lineHeight: '24px'
                }}>
                    {buttonText}
                </Text>
            </Box>
            </SimpleGrid>
        </Button>
    )
}
