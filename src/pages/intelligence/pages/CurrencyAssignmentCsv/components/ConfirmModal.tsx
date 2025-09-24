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

export const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  closeStatus,
  typeActionStatus, 
  messageModal,
  width,
  heigth,
  isAcceptOrCancel,
  isCloseButton,
  onConfirm,
  onReject
}: any) => {
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} isCentered closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent className="modals" 
          style={{
            minWidth: width ? width : '352px',
            minHeight: heigth ? heigth : '160px'
          }}
        >
          <ModalBody >
            <Center display={'flex'} flexDirection={'column'} minHeight='100%' mt={'24px'} gap={'16px'}>
              <Text
                style={{
                  color: 'var(--Gris-Textos, #54595F)',
                  textAlign: 'center',
                  fontFamily: 'Roboto',
                  fontSize: '16px',
                  fontStyle: 'normal',
                  fontWeight: '400',
                  lineHeight: '24px',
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
                  <SimpleGrid columns={2} gap={'16px'}>
                      
                      <>
                      <Box>
                        <Button variant="buttonP" onClick={()=>{
                            if(closeStatus){
                              closeStatus()
                            }
                            if(onReject){
                              onReject()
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
                        <Button variant="buttonP" onClick={() => {
                          if (onConfirm) {
                            onConfirm(); 
                          }
                          onClose();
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
