import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle";
import { useCommonStore } from "@/hooks/useCommonStore";
import useDevice from "@/hooks/useDevice";
import { SelectCommons, SpinnerLoading } from "@/pages/intelligence/components";
import BreadcrumbIF from "@/pages/intelligence/components/Commons/Breadcrumbs/BreadcrumbIF";
import InputIF from "@/pages/intelligence/components/Commons/InputIF";
import SelectIF from "@/pages/intelligence/components/Commons/SelctIF";
import { replaceCharactersAndSpecialCharacters } from "@/shared/utils/validationSchemas";
import { setToastInfo } from "@/store/slices/commons/commonsSlice";
import { useAppDispatch, useAppSelector } from "@/store/slices/hooks/hookStore";
import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Grid,
  GridItem,
  Input,
  InputGroup,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BanksEntities } from "./BanksEntities";
import { CREATE_ROUTE_BANK, customInputs, customSelects, paramsClean, validationSchema } from "./helpers";
import { useBankStore } from "./useBankStore";
const ROUTE_BANK = "/entidades-bancarias/gestion-de-entidades-bancarias"

export const AddBankPage = () => {
  const { states, municipalities, parishes, getStates, getMunicipalities, getParishes } = useCommonStore()
  const { banks, profiles, documentTypes, phones, bankingSector } = useAppSelector(state => state.commons);
  const { bankingEntityType, viewBank, startEditBank, getBakingEntityType, startBank, startGetOneBank } = useBankStore();
  const dispatch = useAppDispatch();
  const [typeForm, setTypeForm] = useState('');
  const { pathname } = useLocation();
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, isTablet, isPc, isXl } = useDevice();
  const [loading, setLoading] = useState(true);
  const navigateTo = () => {
    navigate(ROUTE_BANK, { state: { from: location } });
  };
  useBreadcrumbTitle(pathname === CREATE_ROUTE_BANK ? "Registro de entidad bancaria" : "Editar entidad bancaria");

  const [hideLastLink, setHideLastLink] = useState(false)
  const id = pathname.split("/").pop()?.toString();
  const lengthBank = Object.keys(viewBank).length;

  const setBankFormik = (values?: any) => {
    if (values) {
      formik.setValues((prevValues: any) => ({
        ...prevValues,
        bankingEntity: values.bankingEntity || "",
        rif: values?.rif || "",
        documentType: values?.documentType || "J",
        codeEntity: values.codeEntity || "",
        bankingEntityTypeId: values.bankingEntityTypeId || "",
        bankingSectorId: values.bankingSectorId || "",
        president: values.president || "",
        vicepresident: values.vicepresident || "",
        contactPerson: values.contactPerson || "",
        areaCode: values.areaCode || "0414",
        phoneNumber: values.phoneNumber || "",
        email: values.email || "",
        states: values.states || "",
        municipalities: values.municipalities || "",
        parishId: values.parishId || "",
        mainOfficeAddress: values.mainOfficeAddress || "",
      }));
    } else {
      formik.setValues((prevValues: any) => ({
        ...prevValues,
        bankingEntity: viewBank.bankingEntity || "",
        rif: viewBank.rif?.substring(2).replace(/-/g, '') || "",
        documentType: viewBank.rif?.charAt(0) || "",
        codeEntity: viewBank.codeEntity || "",
        bankingSectorId: viewBank.bankingSectorId || "",
        president: viewBank.president || "",
        vicepresident: viewBank.vicepresident || "",
        contactPerson: viewBank.contactPerson || "",
        areaCode: viewBank.areaCode || "0414",
        phoneNumber: viewBank.phoneNumber || "",
        email: viewBank.email || "",
        bankingEntityTypeId: viewBank?.bankEntityType?.idBankEntityType || "",
        states: viewBank?.parish?.municipality.state.stateId || "",
        municipalities: viewBank?.parish?.municipality.municipalityId || "",
        parishId: viewBank.parishId || "",
        mainOfficeAddress: viewBank.mainOfficeAddress || "",
      }));
    }
  }

  // Cargando Tipo de entidad, estado
  useEffect(() => {
    if (pathname === CREATE_ROUTE_BANK) {
      setTypeForm("crear")
      setHideLastLink(false)
    } else {
      setTypeForm("editar")
      setHideLastLink(true)
    }
    getBakingEntityType()
    getStates()
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (lengthBank === 0 && pathname !== CREATE_ROUTE_BANK) {
        await startGetOneBank(id);
      }
    };
    if (viewBank && pathname !== CREATE_ROUTE_BANK) {
      setBankFormik();
      if (viewBank?.parish?.municipality.state.stateId) {
        getMunicipalities(viewBank?.parish?.municipality.state.stateId as string)
      }
      if (viewBank?.parish?.municipalityId) {
        getParishes(viewBank?.parish?.municipalityId as string)
      }
    }

    fetchData();
  }, [viewBank]);

  const formik = useFormik({
    initialValues: {
      bankingEntity: "",
      documentType: "J",
      rif: "",
      codeEntity: "",
      bankingEntityTypeId: "",
      bankingSectorId: "",
      president: "",
      vicepresident: "",
      contactPerson: "",
      areaCode: "0414",
      phoneNumber: "",
      email: "",
      states: "",
      municipalities: "",
      parishId: "",
      mainOfficeAddress: "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values: BanksEntities) => {
      setLoading(true)
      const val: any = values;
      if (pathname !== CREATE_ROUTE_BANK) {

        // Solo enviamos los inputs correspondientes al endpoint
        const bk: any = viewBank;
        values.rif = values.documentType + '-' + values.rif?.slice(0, -1) + "-" + values.rif?.slice(-1)
        const keysToInclude = ["codeEntity", "bankingEntity", "rif", "bankingEntityTypeId", "parishId", "president", "vicepresident", "contactPerson", "areaCode", "phoneNumber", "email", "mainOfficeAddress", "bankingSectorId"];
        const editedFields = Object.keys(values).reduce((acc: any, key: any) => {
          if (keysToInclude.includes(key) && val[key] !== bk[key]) {
            acc[key] = val[key];
          }
          return acc;
        }, {});

        editedFields.bankingEntityTypeId = values.bankingEntityTypeId
        editedFields.parishId = values.parishId

        const res = await startEditBank(viewBank.bankingEntityId, editedFields);

        if (res.statusCode) {
          dispatch(setToastInfo({
            showToast: true,
            messageToast: {
              title: 'Error al actualizar entidad bancaria',
              description: res.message,
              status: 'error'
            }
          }));
          setBankFormik();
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
          navigate(ROUTE_BANK, { state: { from: 'updateBankSuccess' } });
        }
      } else {
        const params = {
          codeEntity: values.codeEntity,
          bankingEntity: values.bankingEntity,
          rif: values.documentType + '-' + values.rif?.slice(0, -1) + "-" + values.rif?.slice(-1),
          bankingEntityTypeId: values.bankingEntityTypeId,
          parishId: values.parishId,
          bankingSectorId: parseInt(values.bankingSectorId),
          president: values.president,
          vicepresident: values.vicepresident,
          contacPerson: values.contacPerson,
          areaCode: values.areaCode,
          phoneNumber: values.phoneNumber,
          email: values.email,
          mainOfficeAddress: values.mainOfficeAddress,
          contactPerson: values.contactPerson,
        }
        const payload = paramsClean(params)
        const res = await startBank(payload as any);

        if (res.statusCode) {
          dispatch(setToastInfo({
            showToast: true,
            messageToast: {
              title: 'Error al crear entidad bancaria',
              description: res.message,
              status: 'error'
            }
          }));
          setBankFormik(values);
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

  return (
    <>
      <Grid
        templateColumns="repeat(1, 1fr)"
        className="animate__animated animate__fadeIn animate__normal"
        mb={'40px'}
      >
        <BreadcrumbIF className="mt8" hideLastLink={hideLastLink} />
        <GridItem
          display="flex"
          justifyContent={{ base: "center", md: "center" }}
          colSpan={1}
        >
          <Card
            w={{ base: "auto", md: "708px" }}
            margin={{ base: "0 8px", md: "0px" }}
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
                      {pathname === CREATE_ROUTE_BANK
                        ? "Registrar entidad bancaria"
                        : "Editar entidad bancaria"}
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
                      <GridItem>
                        <InputIF formik={formik} {...customInputs.bankingEntity} />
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
                              isInvalid={Boolean(
                                formik.touched.rif && formik.errors.rif
                              )}
                              isRequired
                            >
                              <FormLabel variant="subTitleCreate">
                                RIF de entidad bancaria
                              </FormLabel>
                              <Flex>
                                <InputGroup gap={2}>
                                  <Box
                                    w={isPc || isTablet || isXl ? "40%" : "40%"}
                                  >
                                    <SelectCommons
                                      id="documentType"
                                      style={{
                                        borderRadius: "8px",
                                        border: "1px solid var(--gray-400, #A0AEC0)",
                                        marginRight: '4px',
                                      }}
                                      {...formik.getFieldProps("documentType")}
                                      options={documentTypes.filter(
                                        x => x.identityDocumentTypeId === '5'
                                          || x.identityDocumentTypeId === '6'
                                      ).map(document => {
                                        return {
                                          value: document.documentType,
                                          description: document.documentType
                                        }
                                      })}
                                    />
                                  </Box>
                                  <Input
                                    placeholder="Rif"
                                    maxLength={9}
                                    id="rif"
                                    isRequired
                                    style={{
                                      borderRadius: "8px",
                                      border: "1px solid var(--gray-400, #A0AEC0)",
                                    }}
                                    {...formik.getFieldProps("rif")}
                                    onChange={(event: any) => {
                                      formik.setFieldValue('rif', replaceCharactersAndSpecialCharacters(event.target.value));
                                    }}
                                  />
                                </InputGroup>
                              </Flex>

                              {Boolean(formik.errors.rif) && (
                                <FormErrorMessage>
                                  {formik.errors.rif}
                                </FormErrorMessage>
                              )}
                            </FormControl>
                          </Box>
                          <Box>
                            <InputIF formik={formik} {...customInputs.codeEntity}
                              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                formik.setFieldValue('codeEntity', replaceCharactersAndSpecialCharacters(event.target.value));
                              }}
                            />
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
                            <SelectIF formik={formik} {...customSelects.bankingEntityTypeId}
                              options={bankingEntityType?.map((bankType: any) => {
                                return {
                                  value: bankType?.idBankEntityType,
                                  description: bankType.description
                                }
                              })}
                            />
                          </Box>
                          <Box>
                            <SelectIF formik={formik} {...customSelects.bankingSectorId}
                              options={bankingSector?.map((bankType: any) => {
                                return {
                                  value: bankType?.bankingSectorId,
                                  description: bankType.bankingSector
                                }
                              })}
                            />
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
                            <InputIF formik={formik} {...customInputs.president} />
                          </Box>
                          <Box>
                            <InputIF formik={formik} {...customInputs.vicepresident} />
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
                            <InputIF formik={formik} {...customInputs.contactPerson} />
                          </Box>
                          <Box>
                            <FormControl className="input-field">
                              <FormLabel variant="subTitleCreate">
                                Número de teléfono
                              </FormLabel>
                              <Flex>
                                <InputGroup gap={2}>
                                  <Box
                                    w={isPc || isTablet || isXl ? "60%" : "60%"}
                                  >
                                    <SelectCommons
                                      id="areaCode"
                                      style={{
                                        borderRadius: "8px",
                                        border: "1px solid var(--gray-400, #A0AEC0)",
                                        marginRight: '4px',
                                      }}
                                      {...formik.getFieldProps("areaCode")}
                                      options={phones.map(phone => {
                                        return {
                                          value: phone,
                                          description: phone
                                        }
                                      })}
                                    />
                                  </Box>
                                  <Input
                                    placeholder="Teléfono"
                                    maxLength={7}
                                    id="phoneNumber"
                                    style={{
                                      borderRadius: "8px",
                                      border: "1px solid var(--gray-400, #A0AEC0)",
                                    }}
                                    {...formik.getFieldProps("phoneNumber")}
                                    onChange={(event: any) => {
                                      formik.setFieldValue('phoneNumber', replaceCharactersAndSpecialCharacters(event.target.value));
                                    }}
                                  />
                                </InputGroup>
                              </Flex>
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
                            <InputIF formik={formik} {...customInputs.email} />
                          </Box>
                          <Box>
                            <SelectIF formik={formik} {...customSelects.states}
                              onChangeMethod={(event: any) => {
                                formik.handleChange(event);
                                formik.setFieldValue(
                                  "states",
                                  event.target.value
                                );
                                getMunicipalities(event.target.value as string)
                                formik.setFieldValue("municipalities", '')
                              }}
                              options={states?.map((state: any) => {
                                return {
                                  value: state.stateId,
                                  description: state.stateName
                                }
                              })}
                            />
                          </Box>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem>
                        <SimpleGrid
                          columns={isMobile ? 1 : 2}
                          gap={isMobile ? 2 : 8}
                          w={"100%"}
                        >
                          <Box>
                            <SelectIF formik={formik} {...customSelects.municipalities}
                              onChangeMethod={(event: any) => {
                                formik.handleChange(event);
                                formik.setFieldValue(
                                  "municipalities",
                                  event.target.value
                                );
                                getParishes(event.target.value as string)
                                formik.setFieldValue("parishId", '')
                              }}
                              options={municipalities?.map((state: any) => {
                                return {
                                  value: state?.municipalityId,
                                  description: state.municipalityName
                                }
                              })}
                            />
                          </Box>
                          <Box>
                            <SelectIF formik={formik} {...customSelects.parishId}
                              onChangeMethod={(event: any) => {
                                formik.handleChange(event);
                                formik.setFieldValue(
                                  "parishId",
                                  event.target.value
                                );
                              }}
                              options={parishes?.map((state: any) => {
                                return {
                                  value: state.parishId,
                                  description: state.parishName
                                }
                              })}
                            />
                          </Box>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem>
                        <InputIF formik={formik} {...customInputs.mainOfficeAddress} />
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
                            {pathname === CREATE_ROUTE_BANK
                              ? "Enviar"
                              : "Actualizar"}
                          </Button>
                        </SimpleGrid>
                      </GridItem>
                      <GridItem colSpan={2} display={"flex"}>
                        <Text w={"100%"} textAlign={"center"} pb={"32px"} mt={isMobile || isTablet ? "8px" : '0px'}>
                          Los campos con {" "}
                          <Text as="span" color="red.500" >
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
