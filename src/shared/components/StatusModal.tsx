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
import { SpinnerLoading } from "../../pages/intelligence/components";

export const StatusModal = ({ isOpen, onClose, updateStatus, typeActionStatus, nameActionStatus, loading = false, resetPassword }: any) => {
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent className="modals"
          style={{
            width: '352px',
            height: loading ? '200px' : '160px'
          }}
        >
          <ModalBody >
            <Center display={'flex'} flexDirection={'column'} minHeight='100%'>
              {
                loading ? <SpinnerLoading text="Cargando..." />
                  : <Text
                    style={{
                      color: 'var(--Gris-Textos, #333)',
                      textAlign: 'center',
                      fontFamily: 'Roboto',
                      fontSize: '16px',
                      fontStyle: 'normal',
                      fontWeight: '400',
                      lineHeight: '24px',
                    }}
                  >
                    {
                      typeActionStatus === 'resetPassword'
                      ?
                      '¿Está seguro que desea restablecer la contraseña?'
                      :
                      `¿Desea ${typeActionStatus} ${nameActionStatus}?`
                    }
                  </Text>
              }
              <SimpleGrid columns={2} gap={'16px'} mt={'32px'}>
                <Box>
                  <Button variant="buttonP" onClick={onClose} css={{
                      ':hover': {
                        background: '#1A73AD'
                      },
                      ':disabled': {
                        ':hover': {
                          background: '#1A73AD'
                        }
                      }
                    }} width={'120px'} height={'40px'} borderRadius={'6px'} isDisabled={loading}>
                    <Text
                      style={{
                        color: 'var(--white, #FFF)',
                        fontFamily: 'Roboto',
                        fontSize: '16px',
                        fontStyle: 'normal',
                        fontWeight: '700',
                        lineHeight: '24px',
                      }}
                    >
                      No
                    </Text>
                  </Button>
                </Box>
                <Box>
                  <Button variant="buttonP" onClick={ () =>typeActionStatus === 'resetPassword' ? resetPassword() : updateStatus() } css={{
                      ':hover': {
                        background: '#1A73AD'
                      },
                      ':disabled': {
                        ':hover': {
                          background: '#1A73AD'
                        }
                      }
                    }} width={'120px'} height={'40px'} borderRadius={'6px'} isDisabled={loading}>
                    <Text
                      style={{
                        color: 'var(--white, #FFF)',
                        fontFamily: 'Roboto',
                        fontSize: '16px',
                        fontStyle: 'normal',
                        fontWeight: '700',
                        lineHeight: '24px',
                      }}
                    >
                      Si
                    </Text>
                  </Button>
                </Box>
              </SimpleGrid>
            </Center>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
