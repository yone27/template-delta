import { Text } from '@chakra-ui/react'

const RateDisclaimerText = () => {
    return (
        <Text color={"#333"} fontStyle={"italic"} mb={"24px"}>
            <strong>Nota.</strong> El cálculo del contravalor se estima tomando como base el promedio de las tasas oficiales del BCV correspondientes al período consultado.
        </Text>
    )
}

export default RateDisclaimerText