import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Image,
  InputGroup,
  InputRightElement,
  Stack,
  Input,
  useDisclosure,
  GridItem,
  Grid,
  SimpleGrid,
  Tooltip,
  Text,
} from "@chakra-ui/react";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { useState, useEffect } from "react";
import { ModalPage } from "../../shared";
import { useAppDispatch, useAppSelector } from "../../store/slices/hooks/hookStore";
import { setToastInfo } from "../../store/slices/commons/commonsSlice";
import { replaceCharactersAndSpecialCharacters } from "../../shared/utils/validationSchemas";

export const FormPage = ({ formik, errorMessage, requestOtp, setRequestOtp }: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const { isHasOtp, passTemp } = useAppSelector((state) => state.auth);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useAppDispatch();
  const modalInfo = {
    title: "Recuperar contraseña",
    body: "Si ha olvidado su contraseña debe enviar un correo a Jose.lemus@sudeban.gob.ve con motivo de recuperar su contraseña, enviar número de cédula de identidad."
  };

  useEffect(() => {
    if (errorMessage !== undefined) {
      dispatch(setToastInfo({
        showToast: true,
        messageToast: {
          title: 'Error en la autenticación',
          description: errorMessage,
          status: 'error'
        }
      }));
    }
  }, [errorMessage]);

  return (
    <>
      <SimpleGrid columns={1}>
        <Box className="logo-container">
          <Grid gap={16} display={'flex'} style={{ width: '100%' }} >
            <GridItem display={'flex'}>
              <Image
                src="/logoRifs.svg"
                w={"240px"}
                h={'55.266px'}
                className="logo-image"
              />

            </GridItem>
          </Grid>
        </Box>
        <Box className="secondBox" />
      </SimpleGrid>

      <Box className="container">
        <Box className="content-container">
          <Stack align={"center"}>
            <Image
              src="/intelligence/logoIfColor.svg"
              margin={"32px"}
              width={'220px'}
            />
          </Stack>
          <Stack>
            <FormControl
              className="input-field"
              isRequired
              isInvalid={Boolean(formik.errors.username)}
            >
              <FormLabel>Usuario</FormLabel>
              <InputGroup>
                <Input
                  type="username"
                  maxLength={100}
                  id="username"
                  name="username"
                  value={formik.values.username}
                  onChange={(event) => {
                    formik.handleChange(event);
                    formik.setFieldValue("username", event.target.value);
                  }}
                  onKeyDown={(event) => {
                    if (event.keyCode === 13 && formik.isValid)
                      formik.handleSubmit(event)
                  }}
                />
              </InputGroup>
              {Boolean(formik.errors.username) && (
                <FormErrorMessage>{formik.errors.username}</FormErrorMessage>
              )}
            </FormControl>

            <FormControl
              className="input-field"
              isRequired
              isInvalid={Boolean(formik.errors.password)}
              marginTop={"8px"}
            >
              <FormLabel>Contraseña</FormLabel>
              <InputGroup>
                <Input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formik.values.password || passTemp}
                  onChange={(event) => {
                    formik.handleChange(event);
                    formik.setFieldValue("password", event.target.value);
                  }}
                  onKeyDown={(event) => {
                    if (event.keyCode === 13 && formik.isValid)
                      formik.handleSubmit(event)
                  }}
                  borderBottomWidth="2px"
                  borderColor="gray.300"
                  width="100%"
                />
                <InputRightElement h={"full"}>
                  <Button
                    variant={"ghost"}
                    onClick={() =>
                      setShowPassword((showPassword) => !showPassword)
                    }
                  >
                    {showPassword ? <ViewIcon /> : <ViewOffIcon />}
                  </Button>
                </InputRightElement>
              </InputGroup>
              {Boolean(formik.errors.password) && (
                <FormErrorMessage>{formik.errors.password}</FormErrorMessage>
              )}
            </FormControl>

            {
              isHasOtp && <FormControl
                className="input-field"
                isRequired
                isInvalid={Boolean(formik.errors.password)}
                marginTop={"8px"}
              >
                <FormLabel>Código de verificación</FormLabel>
                <InputGroup>
                  <Input
                    // type={'number'}
                    id="otp"
                    name="otp"
                    maxLength={6}
                    value={formik.values.otp}
                    onChange={(event: any) => {
                      formik.setFieldValue('otp', replaceCharactersAndSpecialCharacters(event.target.value));
                    }}
                    onKeyDown={(event) => {
                      if (event.keyCode === 13 && formik.isValid)
                        formik.handleSubmit(event)
                    }}
                    borderBottomWidth="2px"
                    borderColor="gray.300"
                    width="100%"
                  />
                  <InputRightElement>
                    <Tooltip
                      id="tooltipCharts"
                      width={'110px'}
                      height={'auto'}
                      placement="top"
                      label={
                        requestOtp &&
                        <Text
                          variant={'textSmall'}
                        >
                          El código caducará en 20 minutos.
                        </Text>
                      }
                    >
                      <Button
                        variant={'link'}
                        style={{
                          color: 'var(--gray-500, #718096)',
                          fontFamily: 'Roboto',
                          fontSize: '12px',
                          fontStyle: 'normal',
                          fontWeight: 400,
                          lineHeight: '18px', /* 150% */
                          textDecorationLine: 'underline',
                          position: 'absolute',
                          right: '8px',
                          bottom: '12px',
                        }}
                        css={{
                          ':disabled': {
                            ':hover': {
                              background: 'transparent !important'
                            }
                          }
                        }}
                        isDisabled={requestOtp || !formik.values.username || !formik.values.password}
                        onClick={() => {
                          formik.handleSubmit();
                          formik.values.otp = "";
                          setRequestOtp(true);
                        }}
                      >
                        Solicitar código
                      </Button>
                    </Tooltip>
                  </InputRightElement>
                </InputGroup>
                {Boolean(formik.errors.otp) && (
                  <FormErrorMessage>{formik.errors.otp}</FormErrorMessage>
                )}
              </FormControl>
            }

            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              margin={"16px"}
            >
              <Button
                variant="login-button"
                onClick={(event) => {
                  formik.handleSubmit(event)
                }}
                css={{
                  ':hover': {
                    background: '#1A73AD'
                  }
                }}
                isDisabled={(formik.values.username == '' || formik.values.password == '') || (isHasOtp && (formik.values.otp == '' || !requestOtp))}
              >
                Iniciar sesión
              </Button>
            </Box>

            <Box className="forgot-password" style={{ cursor: "pointer" }} onClick={onOpen}>
              ¿Olvidó su contraseña?
            </Box>
          </Stack>
        </Box>
      </Box>

      <ModalPage isOpen={isOpen} onClose={onClose} data={modalInfo} />
    </>
  );
};
