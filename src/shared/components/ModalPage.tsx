import {
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Text,
  Flex,
} from "@chakra-ui/react";
import "./styles.css";

export const ModalPage = ({ isOpen, onClose, data }: any) => {  
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent className="modals">
          <ModalHeader fontFamily={"Roboto"}>
            <Text variant={'titleH1'}>
              {data.title}
            </Text>
          </ModalHeader>
          <ModalBody>
          <Flex justifyContent="center">
            {Array.isArray(data.body) && data.body.length > 1  ? (
              <Text variant={'textBig'}>
                &middot; {data.body[0]}
                <br />
                &middot; {data.body[1]}
                {data.body.length > 2 && (
                  <>
                    <br />
                    &middot; {data.body[2]}
                  </>
                )}
              </Text>
            ) : (
              <Text fontFamily="Roboto">{data.body}</Text>
            )}
            </Flex>
          </ModalBody>
          <ModalFooter justifyContent="center">
            <Button variant="buttonP" onClick={onClose}>
              Cerrar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
