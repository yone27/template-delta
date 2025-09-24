import { Box, Grid, GridItem, Text } from "@chakra-ui/react";

interface CreditCountCardProps {
  privateCount: number;
  publicCount: number;
  total: number;
}

const CreditCountCard: React.FC<CreditCountCardProps> = ({
  privateCount,
  publicCount,
  total
}) => {
  return (
    <Box borderRadius="md" bg="white" boxShadow="md" borderWidth="0.5px" borderColor={"#A0AEC0"}>
      <Text color={"#54595F"} borderTopRadius={"md"} textAlign="center" fontWeight="bold" p={2} borderBottom={"0.5px solid #A0AEC0"} bg={"#EDF2F7"}>Cantidad de créditos</Text>

      <Grid templateColumns="repeat(3, 1fr)" textAlign="center">
        <GridItem borderRight={"0.5px solid #A0AEC0"}>
          <Text p={2} display={"flex"} alignItems={"center"} justifyContent={"center"} fontWeight={"bold"} fontSize="md" bg={"#48BB78"} color="white">Banca privada:</Text>
          <Text p={2} fontSize="lg" color={"#333"} fontWeight="bold">{privateCount?.toLocaleString("es-VE", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          })}</Text>
        </GridItem>
        <GridItem borderRight={"0.5px solid #A0AEC0"}>
          <Text p={2} display={"flex"} alignItems={"center"} justifyContent={"center"} fontWeight={"bold"} fontSize="md" bg={"#7692BB"} color="white">Banca pública:</Text>
          <Text p={2} fontSize="lg" color={"#333"} fontWeight="bold">{publicCount?.toLocaleString("es-VE", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          })}</Text>
        </GridItem>
        <GridItem>
          <Text p={2} display={"flex"} alignItems={"center"} justifyContent={"center"} fontWeight={"bold"} fontSize="md" bg={"#A0AEC0"} color="white">Cantidad total:</Text>
          <Text p={2} fontSize="lg" color={"#333"} fontWeight="bold">{total?.toLocaleString("es-VE", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          })}</Text>
        </GridItem>
      </Grid>
    </Box>
  );
};

export default CreditCountCard;
