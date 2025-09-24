import { useCurrencyAssignmentCsvStore } from "@/hooks/useCurrencyAssignmentCsvStore";
import { SpinnerLoading } from "@/pages/intelligence/components";
import { setToastInfo } from "@/store";
import { useAppDispatch } from "@/store/slices/hooks/hookStore";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Grid,
    GridItem,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalFooter,
    ModalOverlay,
    Text,
    useToast
} from "@chakra-ui/react";
import { FormikProvider, useFormik } from "formik";
import { useState } from "react";
import { ConfirmModal } from "./ConfirmModal";
import FileUploader from "./FileUploader";
import { FormikSelect } from "./FormikSelect";

interface AddCurrencyAssignmentPageProps {
    isOpen: boolean;
    onClose: () => void;
}

interface FormEntities {
    transactionTypeId: string;
    interventionMedium: string;
}

const options = [
    {
        label: 'Mesa de Cambio',
        value: '1',
    },
    {
        label: 'Intervención Cambiaria',
        value: '2',
        options: [
            { value: 'TDC', label: 'Transferencias' },
            { value: 'EFECTIVO', label: 'Efectivo' },
            { value: 'TDC SUSTITUCION', label: 'Transferencias - Sustituto' },
            { value: 'EFECTIVO SUSTITUCION', label: 'Efectivo - Sustituto' },
        ],
    },
]

export const AddCurrencyAssignmentPage = ({ isOpen, onClose }: AddCurrencyAssignmentPageProps) => {
    // file uploader configuration
    const [file, setFile] = useState<any>({})
    const handleFilesSelected = (selectedFiles: File[]) => {
        setFile(selectedFiles[0])
    };
    const dispatch = useAppDispatch();
    const [processedValues, setProcessedValues] = useState<any>(null);

    const toast = useToast();
    const { uploadCurrencyAssignment, loading } = useCurrencyAssignmentCsvStore();
    const [isOpenConfirmModal, setIsOpenConfirmModal] = useState(false);

    const handleSubmit = async (values: FormEntities) => {
        let transactionTypeId = values.transactionTypeId;
        let interventionMedium = values.interventionMedium

        // Encontrar la opción seleccionada
        const selectedOption = options.find(option =>
            option.value === values.transactionTypeId ||
            option.options?.some(child => child.value === values.transactionTypeId)
        );

        // Si la opción seleccionada es una opción hija
        if (selectedOption?.options) {
            const childOption = selectedOption.options.find(
                child => child.value === values.transactionTypeId
            );

            if (childOption) {
                // Asignar el valor del padre (2) a transactionTypeId
                transactionTypeId = selectedOption.value;
                // Asignar el valor del hijo (TDC o EFECTIVO) a interventionMedium
                interventionMedium = childOption.value;
            }
        } else {
            // Si es una opción padre (Mesa de Cambio)
            transactionTypeId = values.transactionTypeId;
            interventionMedium = '';
        }
        setProcessedValues({
            transactionTypeId,
            interventionMedium
        });
        if (!file) {
            toast({
                title: "Error",
                description: "Por favor seleccione un archivo CSV",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
            return;
        }

        const response = await uploadCurrencyAssignment(file, transactionTypeId, "false", interventionMedium);

        if (response?.data?.statusCode === 409) {
            onOpenConfirmModal();
            return;
        }

        if (response?.data?.statusCode === 400) {
            dispatch(setToastInfo({
                showToast: true,
                messageToast: {
                    title: 'Error al crear indicador',
                    description: response?.data.message,
                    status: 'error'
                }
            }));
            formik.resetForm();
            setFile({})
        } else if (Array.isArray(response?.data?.errors) && response.data.errors.length > 0) {
            const errores = response.data.errors as Array<{ rowNumber?: number; error: string }>;

            errores.forEach((e, i) => {
                setTimeout(() => {
                    dispatch(setToastInfo({
                        showToast: true,
                        messageToast: {
                            title: 'Error al crear asignación de divisas',
                            description: `Fila ${e?.rowNumber ?? (i + 1)}: ${e.error}`,
                            status: 'error',
                            id: `err-${e?.rowNumber ?? i}-${e.error}`
                        }
                    }));
                }, i * 300);
            });
        } else {
            dispatch(setToastInfo({
                showToast: true,
                messageToast: {
                    title: 'Operación exitosa',
                    description: 'Información registrada exitosamente',
                    status: 'success'
                }
            }));
            formik.resetForm();
            setFile({})
            onClose();
            onCloseConfirmModal();
        }
    };

    const handleReject = () => {
    };

    const formik = useFormik({
        initialValues: {
            interventionMedium: "",
            transactionTypeId: "",
        },
        onSubmit: handleSubmit,
    });

    const onOpenConfirmModal = () => {
        setIsOpenConfirmModal(true);
    };

    const onCloseConfirmModal = () => {
        setIsOpenConfirmModal(false);
    };

    const handleConfirm = async (forceReplace?: string) => {
        try {
            const { transactionTypeId, interventionMedium } = processedValues;

            const response = await uploadCurrencyAssignment(file, transactionTypeId, forceReplace, interventionMedium);

            if (response?.data?.statusCode === 400) {
                dispatch(setToastInfo({
                    showToast: true,
                    messageToast: {
                        title: 'Error al crear indicador',
                        description: response?.data.message,
                        status: 'error'
                    }
                }));
                formik.resetForm();
                setFile({})
            } else if (Array.isArray(response?.data?.errors) && response.data.errors.length > 0) {
                const errores = response.data.errors as Array<{ rowNumber?: number; error: string }>;

                errores.forEach((e, i) => {
                    setTimeout(() => {
                        dispatch(setToastInfo({
                            showToast: true,
                            messageToast: {
                                title: 'Error al crear asignación de divisas',
                                description: `Fila ${e?.rowNumber ?? (i + 1)}: ${e.error}`,
                                status: 'error',
                                id: `err-${e?.rowNumber ?? i}-${e.error}`
                            }
                        }));
                    }, i * 300);
                });
            } else {
                dispatch(setToastInfo({
                    showToast: true,
                    messageToast: {
                        title: 'Operación exitosa',
                        description: 'Información registrada exitosamente',
                        status: 'success'
                    }
                }));

                onClose();
                onCloseConfirmModal();
            }
        } catch (error) {
            dispatch(setToastInfo({
                showToast: true,
                messageToast: {
                    title: 'Error al crear indicador',
                    description: 'Error al subir el archivo CSV',
                    status: 'error'
                }
            }));
        } finally {
            formik.resetForm();
            setFile({})
        }
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={() => {
                onClose()
                formik.resetForm();
                setFile({})
            }} isCentered closeOnOverlayClick={false}>
                <ModalOverlay />
                <ModalContent
                    my={4}
                    maxW="1200px"
                    w={'auto'}
                    padding="20px"
                    bg={"#fff"}
                    boxShadow={"0px 4px 6px -1px rgba(0, 0, 0, 0.10), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)"}
                >
                    <ModalCloseButton />
                    <ModalBody>
                        <Box>
                            <Text fontSize={'20px'} color={'#54595F'} textAlign={'center'} mb={'24px'}>
                                Importar asignación de divisas
                            </Text>
                        </Box>
                        <FileUploader onFilesSelected={handleFilesSelected} width="600px" height="auto" loading={loading} />
                        {
                            loading
                                ? <SpinnerLoading />
                                : <Grid
                                    templateColumns={"repeat(1, 1fr)"}
                                    gap={'16px'}
                                    mb={'16px'}
                                >
                                    <GridItem>
                                        <FormikProvider value={formik}>
                                            <form>
                                                <FormControl isRequired>
                                                    <FormLabel variant="subTitleCreate" className="title-filters">
                                                        Tipo de transacción
                                                    </FormLabel>
                                                    <FormikSelect
                                                        name="transactionTypeId"
                                                        placeholder="Tipo de transacción"
                                                        options={options}
                                                    />
                                                </FormControl>
                                            </form>
                                        </FormikProvider>
                                    </GridItem>
                                </Grid>
                        }
                    </ModalBody>
                    <ModalFooter justifyContent="center" pt={0}>
                        <Button isDisabled={loading} variant="action" width="100%" mr={3} onClick={() => {
                            onClose()
                            formik.resetForm();
                            setFile({})
                        }} >Cancelar</Button>
                        <Button
                            variant="action"
                            isDisabled={!(formik.values.transactionTypeId && formik.dirty) ||
                                !file?.name ||
                                loading}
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
                            Cargar
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
            <ConfirmModal
                isOpen={isOpenConfirmModal}
                onClose={onCloseConfirmModal}
                messageModal={"Existe un archivo registrado en este período. ¿Desea reemplazarlo?"}
                height={'100%'}
                isAcceptOrCancel={false}
                onReject={handleReject}
                onConfirm={() => handleConfirm("true")}
            />
        </>
    );
}; 