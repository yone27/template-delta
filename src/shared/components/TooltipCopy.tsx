import { CopyIcon } from "@chakra-ui/icons";
import { Box, IconButton, Text, Tooltip, useToast } from "@chakra-ui/react";
import { FaCircleCheck } from "react-icons/fa6";

const TooltipCopy = ({ numberAccount }: { numberAccount: string }) => {
    const toast = useToast();

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(numberAccount);
            
            toast({
                title: "Copiado",
                description: "Copiado.",
                duration: 2000,
                isClosable: true,
                position: "bottom",
                render: (props) => (
                    <Box
                        bg="#00568E"
                        color="white"
                        p={3}
                        borderRadius="md"
                        boxShadow="lg"
                        border="1px solid"
                        borderColor="blue.600"
                        display={'flex'}
                        alignItems={'center'}
                        justifyContent={'center'}
                        gap={'5px'}
                    >
                        <FaCircleCheck size={20} />
                        <Text fontSize="lg" fontWeight={700} opacity={0.9}>{props.description}</Text>
                    </Box>
                )
            });
        } catch (err) {
            toast({
                title: "Error",
                description: "No se pudo copiar el texto",
                status: "error",
                duration: 2000,
                isClosable: true,
                position: "bottom"
            });
        }
    };

    return (
        <Box display={'flex'} gap={'5px'} justifyContent={'center'}>
            <Tooltip
                id="tooltipCharts"
                placement="top"
                label={numberAccount}
            >
                <Text cursor={'pointer'} alignContent={'center'}>
                    {numberAccount}
                </Text>
            </Tooltip>
            <IconButton
                icon={<CopyIcon />}
                variant={'outline'}
                color={'#00568E'}
                aria-label='Copy clipboard'
                width={'24px'}
                height={'24px'}
                border={'none'}
                onClick={handleCopy}
            />
        </Box>
    )
}

export default TooltipCopy