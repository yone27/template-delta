import {
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  Text,
  Center,
  Box,
  SimpleGrid,
} from "@chakra-ui/react";

interface ConfirmModalProps {
  isOpen?: any;
  onClose?: any;
  updateStatus?: any;
  closeStatus?: any;
  typeActionStatus?: string;
  messageModal?: any;
  width?: string;
  height?: string;
  isAcceptOrCancel?: boolean,
  isCloseButton?: boolean,
  bgColor?: string,
  widthModal?: string,
}
export const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  updateStatus,
  closeStatus,
  typeActionStatus, 
  messageModal,
  width,
  height,
  isAcceptOrCancel,
  isCloseButton,
  bgColor,
  widthModal
}: ConfirmModalProps) => {
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent className="modals" 
          style={{
            minWidth: width ? width : '352px',
            minHeight: height ? height : '160px',
          }}
        >
          {/* <ModalHeader fontFamily={"Roboto"}>Cambiar estatus</ModalHeader> */}
          <ModalBody p={5} bg={bgColor} borderRadius={'16px'}>
            <Center display={'flex'} flexDirection={'column'} minHeight='100%' mt={'24pxpx'}>
              <Text
                style={{
                  color: 'var(--Gris-Textos, #333)',
                  textAlign: 'center',
                  fontFamily: 'Roboto',
                  fontSize: '16px',
                  fontStyle: 'normal',
                  fontWeight: '400',
                  lineHeight: '24px',
                  width: widthModal ? widthModal : '',
                }}
              >
                {
                  messageModal
                  ?
                  messageModal
                  :
                  `¿Desea ${typeActionStatus} Token?`
                }
              </Text>
                {
                  !isCloseButton
                  ? 
                    isAcceptOrCancel !== undefined &&
                    <SimpleGrid columns={2} gap={'16px'} mt={'32px'}> 
                      <>
                          <Box>
                            <Button variant="buttonP" onClick={()=>{
                                if(closeStatus){
                                  closeStatus()
                                }
                                onClose()
                              }} width={'120px'} height={'40px'} borderRadius={'6px'}>
                              <Text
                                style={{
                                  color: 'var(--white, #FFF)',
                                  /* TextoBold/Grande */
                                  fontFamily: 'Roboto',
                                  fontSize: '16px',
                                  fontStyle: 'normal',
                                  fontWeight: '700',
                                  lineHeight: '24px',
                                }}
                              >
                                {
                                  isAcceptOrCancel ? 'Cancelar' : 'No'
                                }
                              </Text>
                            </Button>
                          </Box>
                          <Box>
                            <Button variant="buttonP" onClick={updateStatus} width={'120px'} height={'40px'} borderRadius={'6px'}>
                            <Text
                                style={{
                                  color: 'var(--white, #FFF)',
                                  /* TextoBold/Grande */
                                  fontFamily: 'Roboto',
                                  fontSize: '16px',
                                  fontStyle: 'normal',
                                  fontWeight: '700',
                                  lineHeight: '24px',
                                }}
                              >
                                { isAcceptOrCancel ? 'Aceptar' : 'Si'}
                              </Text>
                            </Button>
                          </Box>
                      </>
                  </SimpleGrid>
                  :
                  <Box width={'100%'} mt={'24px'} mb={'24px'}>
                    <Button variant="buttonP" onClick={()=>{
                        if(closeStatus){
                          closeStatus()
                        }
                        onClose()
                      }} 
                      width={'100%'} 
                      height={'40px'} 
                      borderRadius={'6px'}
                    >
                      <Text
                        style={{
                          color: 'var(--white, #FFF)',
                          /* TextoBold/Grande */
                          fontFamily: 'Roboto',
                          fontSize: '16px',
                          fontStyle: 'normal',
                          fontWeight: '700',
                          lineHeight: '24px',
                        }}
                      >
                        Cerrar
                      </Text>
                    </Button>
                  </Box>
                }
            </Center>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
