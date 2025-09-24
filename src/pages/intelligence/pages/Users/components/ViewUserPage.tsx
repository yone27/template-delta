import {
  Box,
  Button,
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";

export const ViewUserPage = ({ isOpen, onClose, data }: any) => {
  const [isSmallerThan429] = useMediaQuery("(max-width: 429px)");
  const [isBetween430And600] = useMediaQuery(
    "(min-width: 430px) and (max-width: 600px)"
  );
  const [isSmallerThan280] = useMediaQuery("(max-width: 280px)");

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent
          padding="40px 20px"
          width={
            isSmallerThan280
              ? "255px"
              : isSmallerThan429
              ? "340px"
              : isBetween430And600
              ? "400px"
              : "auto"
          }
        >
          <ModalHeader
            style={{
              color: "#00568E",
              fontSize: 16,
              fontFamily: "Roboto",
            }}
          >
            Datos de la entidad bancaria:
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box>
              <Flex alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Entidad bancaria:
                </Text>
                <Text>{data?.bankingEntity?.bankingEntity}</Text>
              </Flex>

              <Flex alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Rif:
                </Text>
                <Text>{data?.bankingEntity?.rif}</Text>
              </Flex>

              <Flex alignItems="center">
                <Text variant="modalText" marginRight="2">
                  Código de la entidad bancaria:
                </Text>
                <Text>{data?.bankingEntity?.codeEntity}</Text>
              </Flex>
            </Box>
          </ModalBody>
          <ModalHeader
            style={{
              color: "#00568E",
              fontSize: 16,
              fontFamily: "Roboto",
            }}
          >
            Datos de usuario:
          </ModalHeader>
          <ModalBody>
            <Box>
              <Flex alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Usuario:
                </Text>
                <Text>{data?.username}</Text>
              </Flex>

              <Flex alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Doc. de identidad:
                </Text>
                <Text>{data?.document}</Text>
              </Flex>

              <Flex marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Nombre y apellido:
                </Text>
                <Box>
                  <Text>
                    {`${data?.firstName} ${data?.secondName || ""} ${
                      data?.lastName
                    } ${data?.secondLastName || ""}`}
                  </Text>
                </Box>
              </Flex>

              <Flex alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Teléfono:
                </Text>
                <Text>{data?.phone}</Text>
              </Flex>
              <Flex alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Perfil:
                </Text>
                <Text>{data?.profile?.profile}</Text>
              </Flex>
            </Box>
          </ModalBody>
          <ModalFooter justifyContent="center" >
            <Button variant='buttonP' width="100%" onClick={onClose}>Cerrar</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
