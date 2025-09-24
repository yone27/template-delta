import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  FormControl,
  GridItem,
  Input,
  Text,
  FormLabel,
  InputGroup,
  FormErrorMessage,
  Grid,
  CardHeader,
  SimpleGrid,
  Switch,
} from "@chakra-ui/react";
import {
  useUserStore,
} from "../../../../../hooks";
import { useLocation, useNavigate } from "react-router-dom";
import {
  IUser,
} from "../../../../../shared";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import useDevice from "@/hooks/useDevice";
import { useAppDispatch, useAppSelector } from "../../../../../store/slices/hooks/hookStore";
import { SelectCommons, SpinnerLoading } from "../../../components";
import { UsersEntities } from "../../../../../Entities/Users/UsersEntities";
import { replaceCharactersAndSpecialCharacters } from "../../../../../shared/utils/validationSchemas";
import { setToastInfo } from "../../../../../store/slices/commons/commonsSlice";
import { customInputs, customSelects, validationSchema } from "./helpers";
import SelectIF from "../../../components/Commons/SelctIF";
import InputIF from "../../../components/Commons/InputIF";
import Breadcrumbs from "../../../components/Commons/Breadcrumbs/Breadcrumbs";
import useBreadcrumbTitle from "../../../../../hooks/useBreadcrumbTitle";

export const AddUserPage = () => {
  const { viewUser, startUser, startGetOneUser, startEditUser } = useUserStore();
  const [selectedBankingEntityRif, setSelectedBankingEntityRif] = useState<string>();
  const [selectedBankingEntityIds, setSelectedBankingEntityId] = useState<string>();
  const { pathname } = useLocation();
  useBreadcrumbTitle(pathname === "/usuario/crear-usuario" ? "Registro de Usuario" : "Editar Usuario");
  const location = useLocation();
  const navigate = useNavigate();
  const navigateTo = () => {
    navigate("/usuario", { state: { from: location } });
  };
  const { banks, profiles, documentTypes, phones } = useAppSelector(state => state.commons);
  const inputStyle = {
    borderRadius: "8px",
    border: "1px solid var(--gray-400, #A0AEC0)"
  }

  const selectStyle = {
    borderRadius: '8px',
    border: '1px solid var(--gray-400, #A0AEC0)',
    background: 'var(--gray-200, #E2E8F0)'
  }

  const changeBank = (value: string) => {
    const filter = banks.find((el: IUser) => el.bankingEntityId === value);
    if (filter) {
      setSelectedBankingEntityRif(filter?.rif);
      setSelectedBankingEntityId(filter?.codeEntity);
    }
  };

  const id = pathname.split("/").pop()?.toString();
  const lengthUser = Object.keys(viewUser).length;

  const setUserFormik = (values?: any) => {
    if (values) {
      formik.setValues((prevValues: any) => ({
        ...prevValues,
        username: values.username || "",
        bankingEntityId: values?.bankingEntityId || "",
        firstName: values.firstName || "",
        secondName: values.secondName || "",
        lastName: values.lastName || "",
        secondLastName: values.secondLastName || "",
        documentType: values.documentType || 1,
        document: values.document || "",
        phone: values.phone?.slice(4) || "",
        phoneList: values.phone?.slice(0, 4) || "",
        profileId: values.profileId || "",
        isActiveOtp: values.isActiveOtp || "",
      }));
      if (values?.bankingEntity?.rif) {
        setSelectedBankingEntityRif(values.bankingEntity.rif);
      }

      if (values?.bankingEntity?.bankingEntityId) {
        setSelectedBankingEntityId(values.bankingEntity.codeEntity);
      }
    } else {
      formik.setValues((prevValues: any) => ({
        ...prevValues,
        username: viewUser.username || "",
        bankingEntityId: viewUser?.bankingEntity?.bankingEntityId || "",
        firstName: viewUser.firstName || "",
        secondName: viewUser.secondName || "",
        lastName: viewUser.lastName || "",
        secondLastName: viewUser.secondLastName || "",
        documentType: viewUser.documentType || 1,
        document: viewUser.document || "",
        phone: viewUser.phone?.slice(4) || "",
        phoneList: viewUser.phone?.slice(0, 4) || "",
        profileId: viewUser.profileId || "",
        isActiveOtp: viewUser.isActiveOtp || "",
      }));
      if (viewUser?.bankingEntity?.rif) {
        setSelectedBankingEntityRif(viewUser.bankingEntity.rif);
      }

      if (viewUser?.bankingEntity?.bankingEntityId) {
        setSelectedBankingEntityId(viewUser.bankingEntity.codeEntity);
      }
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      if (lengthUser === 0 && pathname !== "/usuario/crear-usuario") {
        await startGetOneUser(id);
      }
    };

    if (viewUser && pathname !== "/usuario/crear-usuario") {
      setUserFormik();
    }

    fetchData();
  }, [viewUser]);
  const { isMobile, isTablet, isPc, isXl } = useDevice();
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      username: "",
      bankingEntityId: "",
      firstName: "",
      secondName: "",
      lastName: "",
      secondLastName: "",
      documentType: "1",
      document: "",
      phone: "",
      profileId: "",
      phoneList: "0414",
      isActiveOtp: true,
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values: UsersEntities) => {
      setLoading(true);
      const val: any = values;
      val.phone = val.phoneList + val.phone;
      delete val.phoneList;

      if (pathname !== "/usuario/crear-usuario") {
        const user: any = viewUser;
        const editedFields = Object.keys(values).reduce((acc: any, key: any) => {
          if (val[key] !== user[key]) {
            acc[key] = val[key];
          }
          return acc;
        }, {});
        const res = await startEditUser(id, editedFields);
        if (res.statusCode) {
          dispatch(setToastInfo({
            showToast: true,
            messageToast: {
              title: 'Error al actualizar usuario',
              description: res.message,
              status: 'error'
            }
          }));
          setUserFormik();
          setLoading(false);
        } else {
          dispatch(setToastInfo({
            showToast: true,
            messageToast: {
              title: 'Operación exitosa',
              description: res.message,
              status: 'success'
            }
          }));
          setLoading(false);
          navigate("/usuario", { state: { from: 'updateUserSuccess' } });
        }
      } else {
        const res = await startUser(values);
        if (res.statusCode) {
          dispatch(setToastInfo({
            showToast: true,
            messageToast: {
              title: 'Error al crear usuario',
              description: res.message,
              status: 'error'
            }
          }));
          setUserFormik(values);
          setLoading(false);
        } else {
          dispatch(setToastInfo({
            showToast: true,
            messageToast: {
              title: 'Operación exitosa',
              description: res,
              status: 'success'
            }
          }));
          setLoading(false);
          navigateTo();
        }
      }
    },
  });

  useEffect(() => {
    if (banks && profiles && documentTypes)
      setLoading(false);
  }, [banks, profiles, documentTypes])

  const dispatch = useAppDispatch();
  const [typeForm, setTypeForm] = useState('');
  useEffect(() => {
    setTypeForm(
      pathname === "/usuario/crear-usuario"
        ? "crear"
        : "editar"
    )
  }, []);

  return (
    <>
      <Grid
        templateColumns="repeat(1, 1fr)"
        className="animate__animated animate__fadeIn animate__normal"
        mb={'24px'}
      >
        <Breadcrumbs url={"/usuario"} titleLink={"Usuarios"} titleHeader={pathname === "/usuario/crear-usuario" ? "Registro de usuario" : "Editar usuario"} className="mt8" />
        <GridItem
          display="flex"
          justifyContent={{ base: "center", md: "center" }}
          colSpan={1}
        >
          <Card
            w={{ base: "auto", md: "708px" }}
            margin={{ base: "0 24px", md: "0px" }}
            minH={'800px'}
            maxHeight="auto"
            borderRadius="8"
            boxShadow="0px 25px 50px -12px rgba(0, 0, 0, 0.25)"
          >
            {
              loading
                ?
                <SpinnerLoading minHeight="800px" text={typeForm === 'crear' ? 'Guardando...' : 'Editando...'} />
                :
                <>
                  <CardHeader mt="20px">
                    <Text variant={'titleH1'}>
                      {pathname === "/usuario/crear-usuario"
                        ? "Registrar Usuario"
                        : "Editar Usuario"}
                    </Text>
                  </CardHeader>
                  <CardBody padding="0px" w={"100%"}>
                    <Grid
                      templateColumns={"repeat(2, 1fr)"}
                      ml={isMobile || isTablet ? 8 : 20}
                      mr={isMobile || isTablet ? 8 : 20}
                      display={"flex"}
                      flexDirection={"column"}
                      gap={isMobile ? '8px' : '16px'}
                    >
                      <GridItem colSpan={2} display={"flex"}>
                        <Text fontWeight="bold" variant="titleH3">
                          Datos del usuario
                        </Text>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <SelectIF formik={formik} {...customSelects.bankingEntityId}
                          onChangeMethod={(event: any) => {
                            changeBank(event.target.value);
                            formik.handleChange(event);
                            formik.setFieldValue(
                              "bankingEntityId",
                              event.target.value
                            );
                          }}
                          options={banks.filter(x => x.bankingEntityId === '2').map(bank => {
                            return {
                              value: bank.bankingEntityId,
                              description: bank.bankingEntity
                            }
                          })}
                        />
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <SimpleGrid
                          columns={isMobile ? 1 : 2}
                          gap={isMobile ? 4 : 8}
                          w={"100%"}
                        >
                          <Box >
                            <Text variant="subTitleCreate">Rif</Text>
                            <Input
                              placeholder="Rif"
                              readOnly
                              variant="readonly"
                              value={selectedBankingEntityRif}
                            />
                          </Box>
                          <Box>
                            <Text variant="subTitleCreate">Código de la entidad bancaria</Text>
                            <Input
                              placeholder="Código de la entidad bancaria"
                              readOnly
                              variant="readonly"
                              value={selectedBankingEntityIds}
                            />
                          </Box>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <Text fontWeight="bold" variant="titleH3" mt={"16px"}>
                          Datos de la persona responsable
                        </Text>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <SimpleGrid
                          columns={isMobile ? 1 : 2}
                          gap={isMobile ? 2 : 8}
                          w={"100%"}
                        >
                          <Box>
                            <FormControl
                              className="input-field"
                              isRequired
                              isInvalid={Boolean(
                                formik.touched.username && formik.errors.username
                              )}
                            >
                              <FormLabel variant="subTitleCreate">Correo</FormLabel>
                              <InputGroup>
                                <Input
                                  style={inputStyle}
                                  placeholder="Correo"
                                  id="username"
                                  {...formik.getFieldProps("username")}
                                />
                              </InputGroup>
                              {Boolean(formik.errors.username) && (
                                <Box marginBottom="19px">
                                  <FormErrorMessage>
                                    {formik.errors.username}
                                  </FormErrorMessage>
                                </Box>
                              )}
                            </FormControl>
                          </Box>
                          <Box>
                            <FormControl
                              className="input-field"
                              isInvalid={Boolean(
                                formik.touched.document && formik.errors.document
                              )}
                              isRequired
                            >
                              <FormLabel variant="subTitleCreate">
                                Documento de identidad
                              </FormLabel>
                              <Flex>
                                <InputGroup gap={2}>
                                  <Box
                                    w={isPc || isTablet || isXl ? "40%" : "40%"}
                                  >
                                    <SelectCommons
                                      variant="filled"
                                      id="documentType"
                                      style={{
                                        ...selectStyle,
                                        borderRadius: '8px',
                                        marginRight: '4px',
                                      }}
                                      {...formik.getFieldProps("documentType")}
                                      onChangeMethod={(event: any) => {
                                        formik.handleChange(event);
                                        formik.setFieldValue(
                                          "documentType",
                                          event.target.value
                                        );
                                      }}
                                      options={documentTypes.filter(
                                        x => x.identityDocumentTypeId === '1'
                                          || x.identityDocumentTypeId === '2'
                                          || x.identityDocumentTypeId === '3'
                                      ).map(document => {
                                        return {
                                          value: document.identityDocumentTypeId,
                                          description: document.documentType
                                        }
                                      })}
                                    />
                                  </Box>
                                  <Input
                                    placeholder="N° Documento"
                                    maxLength={12}
                                    id="document"
                                    isRequired
                                    style={inputStyle}
                                    {...formik.getFieldProps("document")}
                                    onChange={(event: any) => {
                                      formik.setFieldValue('document', replaceCharactersAndSpecialCharacters(event.target.value));
                                    }}
                                  />
                                </InputGroup>
                              </Flex>

                              {Boolean(formik.errors.document) && (
                                <FormErrorMessage>
                                  {formik.errors.document}
                                </FormErrorMessage>
                              )}
                            </FormControl>
                          </Box>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <SimpleGrid
                          columns={isMobile ? 1 : 2}
                          gap={isMobile ? 2 : 8}
                          w={"100%"}
                        >
                          <Box>
                            <InputIF formik={formik} {...customInputs.firstName} />
                          </Box>
                          <Box>
                            <InputIF formik={formik} {...customInputs.secondName} />
                          </Box>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <SimpleGrid
                          columns={isMobile ? 1 : 2}
                          gap={isMobile ? 2 : 8}
                          w={"100%"}
                        >
                          <Box>
                            <InputIF formik={formik} {...customInputs.lastName} />
                          </Box>
                          <Box>
                            <InputIF formik={formik} {...customInputs.secondLastName} />
                          </Box>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <SimpleGrid
                          columns={isMobile ? 1 : 2}
                          gap={isMobile ? 2 : 8}
                          w={"100%"}
                        >
                          <Box>
                            <FormControl
                              className="input-field"
                              isRequired
                              isInvalid={Boolean(
                                formik.touched.phone && formik.errors.phone
                              )}
                            >
                              <FormLabel variant="subTitleCreate">
                                Número de teléfono
                              </FormLabel>
                              <InputGroup gap={2}>
                                <Box
                                  w={isPc || isTablet || isXl ? "50%" : "50%"}
                                >
                                  <SelectCommons
                                    variant="filled"
                                    id="phoneList"
                                    style={{
                                      ...selectStyle,
                                      borderRadius: '8px',
                                      marginRight: '4px',
                                    }}
                                    {...formik.getFieldProps("phoneList")}
                                    onChangeMethod={(event: any) => {
                                      formik.handleChange(event);
                                      formik.setFieldValue(
                                        "phoneList",
                                        event.target.value
                                      );
                                    }}
                                    options={phones.map(phone => {
                                      return {
                                        value: phone,
                                        description: phone
                                      }
                                    })}
                                  />
                                </Box>
                                <Box w={isPc || isTablet || isXl ? "100%" : "100%"}>
                                  <Input
                                    style={inputStyle}
                                    placeholder="Número de teléfono"
                                    id="phone"
                                    maxLength={7}
                                    {...formik.getFieldProps("phone")}
                                    onChange={(event: any) => {
                                      formik.setFieldValue('phone', replaceCharactersAndSpecialCharacters(event.target.value));
                                    }}
                                  />
                                </Box>
                              </InputGroup>
                              {Boolean(formik.errors.phone) && (
                                <FormErrorMessage>
                                  {formik.errors.phone}
                                </FormErrorMessage>
                              )}
                            </FormControl>
                          </Box>
                          <Box>
                            <SelectIF formik={formik} {...customSelects.profileId}
                              onChangeMethod={(event: any) => {
                                formik.handleChange(event);
                                formik.setFieldValue(
                                  "profileId",
                                  event.target.value
                                );
                              }}
                              options={profiles.map(profile => {
                                return {
                                  value: profile.profileId,
                                  description: profile.profile
                                }
                              })}
                            />
                          </Box>
                        </SimpleGrid>
                      </GridItem>

                      <GridItem colSpan={2} display={"flex"}>
                        <Flex>
                          <FormLabel variant="subTitleCreate">
                            ¿Inicio de sesión con clave temporal?
                          </FormLabel>
                          <Switch
                            isChecked={formik.values.isActiveOtp}
                            {...formik.getFieldProps("isActiveOtp")}
                          />
                        </Flex>
                      </GridItem>

                      <GridItem colSpan={2} display={"flex"}>
                        <SimpleGrid
                          columns={isMobile ? 1 : 2}
                          gap={isMobile ? 2 : 8}
                          w={"100%"}
                        >
                          <Button
                            variant="action"
                            onClick={navigateTo}
                            width={"100%"}
                            css={{
                              ':hover': {
                                background: '#1A73AD'
                              }
                            }}
                            mb={isMobile || isTablet ? "8px" : "0px"}
                          >
                            Cancelar
                          </Button>
                          <Button
                            variant="action"
                            isDisabled={!(formik.isValid && formik.dirty)}
                            onClick={(event: any) => {
                              formik.handleSubmit(event);
                            }}
                            width={"100%"}
                            css={{
                              ':hover': {
                                background: '#1A73AD'
                              }
                            }}
                          >
                            {pathname === "/usuario/crear-usuario"
                              ? "Enviar"
                              : "Actualizar"}
                          </Button>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <Text w={"100%"} textAlign={"center"} pb={"32px"} mt={isMobile || isTablet ? "8px" : '0px'}>
                          Los campos con {" "}
                          <Text as="span" color="red.500">
                            *
                          </Text>{" "}
                          son obligatorios
                        </Text>
                      </GridItem>
                    </Grid>
                  </CardBody>
                </>
            }
          </Card>
        </GridItem>
      </Grid>
    </>
  );
};
