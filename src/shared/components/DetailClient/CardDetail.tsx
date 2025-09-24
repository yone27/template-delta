import { Box, Text } from '@chakra-ui/react'

const CardDetail = ({ bg, maxH, title, amount, isFormat = true, borderRadius, className, border, customFormat }: { maxH?: string, border?: string, className?: string, bg?: string, title: string, amount: number, isFormat?: boolean, borderRadius?: string, customFormat?: (amount: number) => string }) => {
    return (
        <Box
            background={bg}
            borderRadius={borderRadius ? borderRadius : "8px"}
            flex={1}
            color={"white"}
            border={border ? border : "0.5px solid var(--gray-400, #A0AEC0)"}
            padding={"20px 30px"}
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            minHeight={"120px"}
            className={className}
            maxHeight={maxH}
        >
            <Text fontSize={"18px"} textAlign={"center"}>{title}: <strong style={{ display: "block" }}>
                {isFormat ? customFormat ? customFormat(amount) : amount?.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : amount}</strong></Text>
        </Box>
    )
}

export default CardDetail