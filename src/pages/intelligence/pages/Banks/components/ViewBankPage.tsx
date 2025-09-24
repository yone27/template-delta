import {
  Box,
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalOverlay,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";

export const ViewBankPage = ({ isOpen, onClose, data }: any) => {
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
        mt={8}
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
          <ModalCloseButton />
          <ModalBody>
            <Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Rif:
                </Text>
                <Text>{data?.rif}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Entidad bancaria:
                </Text>
                <Text>{data?.bankingEntity}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Código de la entidad:
                </Text>
                <Text>{data?.codeEntity}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Tipo de entidad bancaria:
                </Text>
                <Text>{data?.bankEntityType?.description}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Sector bancario:
                </Text>
                <Text>{data?.bankingSector?.bankingSector}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Presidente:
                </Text>
                <Text>{data?.president}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Vicepresidente:
                </Text>
                <Text>{data?.vicepresident}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Persona responsable:
                </Text>
                <Text>{data?.contactPerson}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Teléfono de contacto:
                </Text>
                <Text>{data?.areaCode} - {data?.phoneNumber}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Correo electrónico:
                </Text>
                <Text>{data?.email}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Estado:
                </Text>
                <Text>{data?.parish?.municipality?.state.stateName}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Municipio:
                </Text>
                <Text>{data?.parish?.municipality.municipalityName}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Parroquia:
                </Text>
                <Text>{data?.parish?.parishName}</Text>
              </Box>
              <Box alignItems="center" marginBottom="20px">
                <Text variant="modalText" marginRight="2">
                  Dirección de oficina principal:
                </Text>
                <Text>{data?.mainOfficeAddress}</Text>
              </Box>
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
