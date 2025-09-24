import { Box, Center, IconButton, Text, useToast } from "@chakra-ui/react"
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../../../store/slices/hooks/hookStore";
import { setToastInfo } from "../../../../../store/slices/commons/commonsSlice";
import { BsCheckCircleFill, BsXCircleFill } from "react-icons/bs";

export const ToastLayout = () => {
    const dispatch = useAppDispatch();
    const { showToast, messageToast } = useAppSelector( state => state.commons );
    const toast = useToast();
    const colors = [
        {
            color: '#00568E',
            status: 'success'
        },
        {
            color: 'var(--chakra-colors-red-500)',
            status: 'error'
        },
        {
            color: '#ec942c',
            status: 'warning'
        }
    ]
    
    useEffect(() => {
      if( showToast ) {
        toast({
            title: messageToast.title,
            description: messageToast.description,
            duration: 5000,
            isClosable: true,
            render: () => (
                <Box
                    style={{
                        backgroundColor: colors.find( x => x.status === messageToast.status)?.color,
                        color: 'white',
                        borderRadius: '8px',
                    }}
                    p={3}
                    
                >
                    <Center gap={'8px'}>
                        {
                            messageToast.status === 'success' &&
                            <BsCheckCircleFill />
                        }
                        {
                            messageToast.status === 'error' &&
                            <IconButton
                                icon={<BsXCircleFill />}
                                color="white"
                                aria-label="Cerrar"
                                size="sm"
                                variant="unstyled"
                                w={'20px'}
                                onClick={() => toast.closeAll()} // Cerrar el toast cuando se hace clic en el botón
                            />
                        }
                        <Text 
                            style={{
                                color: 'var(--white, #FFF)',
                                textAlign: 'center',
                                fontFamily: 'Roboto',
                                fontSize: '16px',
                                fontStyle: 'normal',
                                fontWeight: '700',
                                lineHeight: '24px',
                            }}
                        >
                            {messageToast.description}
                        </Text>
                        
                    </Center>
                </Box>
            ),
        })

        // reiniciar toast a initial state
        dispatch(
            setToastInfo({
                showToast: false,
                messageToast:{
                    title: '',
                    messageToast: ''
                }
            })
        )
      }
    }, [showToast])

    return(
        <></>
    );
}
