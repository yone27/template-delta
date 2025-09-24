import { Box, Flex, Grid, GridItem, Text } from "@chakra-ui/react";
import { IoEllipse } from "react-icons/io5";

type BankInfo = {
  label: string;
  amount: number;
  counter: number;
  color: string;
};

type Summary = {
  label: string;
  amount: number;
  color: string;
  currency: string;
};

interface LiquidatedAmountsCardProps {
  bankData: BankInfo[];
  summary: Summary[];
}

const LiquidatedAmountsCard: React.FC<LiquidatedAmountsCardProps> = ({
  bankData,
  summary
}) => {
  return (
    <Box borderWidth="0.5px" borderColor={"#A0AEC0"} borderRadius="md" bg="white" boxShadow="md">
      <Text color={"#54595F"} borderTopRadius={"md"} textAlign="center" fontWeight="bold" p={2} borderBottom={"0.5px solid #A0AEC0"} bg={"#EDF2F7"}>Monto liquidado</Text>

      <Grid templateColumns="repeat(2, 1fr)">
        {bankData.map((bank) => (
          <>
            <GridItem textAlign="center" p={4} borderRight={"0.5px solid #A0AEC0"} borderBottom={"0.5px solid #A0AEC0"}>
              <Text fontSize="md" color={"#54595F"} fontWeight={"bold"} display={"flex"} alignItems={"center"} justifyContent={"center"} gap={2}>
                <IoEllipse color={bank.color} />
                {bank.label}
              </Text>
              <Text fontSize="md" fontWeight="bold" color="#333">
                {bank.amount?.toLocaleString("es-VE", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
              </Text>
            </GridItem>
            <GridItem textAlign="center" p={4} borderBottom={"0.5px solid #A0AEC0"}>
              <Text fontSize="md" color={"#54595F"} fontWeight={"bold"} display={"flex"} alignItems={"center"} justifyContent={"center"} gap={2}>
                <IoEllipse color={bank.color} />
                Contravalor USD:
              </Text>
              <Text fontSize="md" fontWeight="bold" color="#333">
                {bank.counter?.toLocaleString("es-VE", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
              </Text>
            </GridItem>
          </>
        ))}
      </Grid>

      <Flex justify="space-around">
        {summary.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === summary.length - 1;

          return (
            <Box
              key={index}
              textAlign="center"
              p={4}
              flex={1}
              bg="#E2E8F0"
              borderRight={isLast ? "none" : "0.5px solid #A0AEC0"}
              borderBottomLeftRadius={isFirst ? "md" : undefined}
              borderBottomRightRadius={isLast ? "md" : undefined}
            >
              <Text fontSize="md" fontWeight="bold" color="#333">
                {item.label}
              </Text>
              <Text
                fontSize="md"
                fontWeight="bold"
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={2}
              >
                <Box
                  as="span"
                  fontSize="xs"
                  color="white"
                  px={2}
                  py={0.5}
                  borderRadius="2px"
                  bg={item.color}
                >
                  {item.currency}
                </Box>
                {item.amount?.toLocaleString("es-VE", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
              </Text>
            </Box>
          );
        })}
      </Flex>
    </Box>
  );
};

export default LiquidatedAmountsCard;
