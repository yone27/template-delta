import { Text } from "@chakra-ui/react";

/* Badge de capa */
export const capaTag = (label: string) => {
    const bg =
        label.includes('1') ? '#4E6DD1' :
            label.includes('2') ? '#9BD771' :
                label.includes('3') ? '#EAB949' :
                    '#A0AEC0';
    return (
        <Text as="span" fontWeight={600} color="white" bg={bg} px={2} py={0.5} borderRadius="4px">
            {label}
        </Text>
    );
};