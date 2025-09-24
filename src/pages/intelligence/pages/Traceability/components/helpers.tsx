import * as yup from "yup";
import {
    validationMessages,
} from "../../../../../shared";
import { Box, Button, Text } from "@chakra-ui/react";
import { BsFillPencilFill } from "react-icons/bs";
import { Icon } from '@chakra-ui/react'

export const colorsObservations = [
    {
        type: 'A',
        color: '#3182CE'
    },
    {
        type: 'B',
        color: '#38B2AC'
    },
    {
        type: 'C',
        color: '#00B5D8'
    }
];

export const validationSchema = yup.object({
    templateTittle: yup.string().required(validationMessages.required("Título de la plantilla")),
});

interface ConfigData {
    data: any[];
    fields: string[];
    switchOnChange?: any;
    onEditClick?: (entity: any) => void;
    onViewClick?: (entity: any, index: number) => void;
    titleEdit?: string;
    iconView?: () => JSX.Element;
    titleView?: string;
}

export const getEntitiesMapped = (configData: ConfigData) => {
    const { data,
        fields,
        onViewClick,
        onEditClick,
        titleEdit = "Editar",
        iconView,
        titleView = "Consultar"
    } = configData;

    return data?.map((entity: any) => {
        const { ...rest } = entity;

        const viewButton = (
            <Button
                variant="link"
                color="#00568E"
                marginRight="5px"
                _hover={{
                    background: "none",
                    color: "teal.500",
                }}
                onClick={() => onViewClick && onViewClick(entity, 1)}
            >
                <Box>
                    {
                        iconView ?
                            iconView() :
                            <Icon w={'20px'} h={'20px'}>
                                <path
                                    fillRule='evenodd'
                                    clipRule='evenodd'
                                    d='M5 12.5H10V11.25H5V12.5ZM5 10H12.5V8.75H5V10ZM5 7.5H15V6.25H5V7.5ZM17.5 15H2.5V3.75H17.5V15ZM2.5 2.5C1.8125 2.5 1.25 3.0625 1.25 3.75V15C1.25 15.6875 1.8125 16.25 2.5 16.25H17.5C18.1875 16.25 18.75 15.6875 18.75 15V3.75C18.75 3.0625 18.1875 2.5 17.5 2.5H2.5Z'
                                    fill="#00568E"
                                />
                            </Icon>
                    }
                </Box>
                <Text variant="actionTextBtn">
                    {titleView}
                </Text>
            </Button>
        );

        const editButton = (
            <Button
                variant="link"
                color="#00568E"
                marginLeft="8px"
                _hover={{
                    background: "none",
                    color: "teal.500",
                }}
                onClick={() => onEditClick && onEditClick(entity)}
            >
                <BsFillPencilFill />
                <Text variant="actionTextBtn">
                    {titleEdit}
                </Text>
            </Button>
        );

        const mappedFields: Record<string, any> = {};
        fields.forEach(field => {
            if (field.includes('.')) {
                const [parent, child] = field.split('.');
                if (rest[parent] && rest[parent][child]) {
                    mappedFields[parent] = rest[parent][child];
                }
            } else {
                if (field === 'description') {
                    if (rest.observationClassifications.length) {
                        mappedFields[field] = rest.observationClassifications.map((observation: any) => {
                            return (
                                <Box
                                    display={'flex'}
                                    alignItems={'center'}
                                >
                                    <Text
                                        variant={'textBoldBig'}
                                        color={colorsObservations.find(x => x.type === observation.observationType.observationCode)?.color}
                                        marginRight={'8px'}
                                    >
                                        ({observation.observationType.observationCode})
                                    </Text>
                                    <Text
                                        variant={'textMedium'}
                                        color={'#333'}
                                        textAlign={'justify'}
                                    >
                                        {observation.observationType.description}
                                    </Text>
                                </Box>
                            );
                        })
                    } else {
                        mappedFields[field] = (
                            <Box textAlign={'justify'} display={'flex'}>
                                <Text
                                    variant={'textMedium'}
                                    color={'#333'}
                                    textAlign={'justify'}
                                >
                                    {rest.description}
                                </Text>
                            </Box>
                        )
                    }
                } else {
                    mappedFields[field] = rest[field];
                }
            }
        });

        return {
            ...mappedFields,
            ...(onViewClick || onEditClick
                ? {
                    action: (
                        <Box display={'flex'} justifyContent={'center'}>
                            {onViewClick ? viewButton : null}
                            {onEditClick ? editButton : null}
                        </Box>
                    )
                }
                : {})
        };

    });
};

const currentMonth = new Date().getMonth() + 1;

export const months = [
    { name: 'enero', value: '01' },
    { name: 'febrero', value: '02' },
    { name: 'marzo', value: '03' },
    { name: 'abril', value: '04' },
    { name: 'mayo', value: '05' },
    { name: 'junio', value: '06' },
    { name: 'julio', value: '07' },
    { name: 'agosto', value: '08' },
    { name: 'septiembre', value: '09' },
    { name: 'octubre', value: '10' },
    { name: 'noviembre', value: '11' },
    { name: 'diciembre', value: '12' }
].filter(month => parseInt(month.value) <= currentMonth);

const selectStyle = {
    borderRadius: '8px',
    border: '1px solid var(--gray-400, #A0AEC0)',
    background: 'var(--gray-200, #E2E8F0)'
}

export const customSelectsTraceability = {
    months: {
        select: {
            id: 'months',
            inputName: 'Mes',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    years: {
        select: {
            id: 'years',
            inputName: 'Año',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    profileId: {
        select: {
            id: 'profileId',
            inputName: 'Perfil',
            style: selectStyle
        },
        formControl: {
            isRequired: false,
            className: 'nomargin'
        },
        labelClass: 'title-filters'
    },
    moduleId: {
        select: {
            id: 'moduleId',
            inputName: 'Módulo',
            style: selectStyle
        },
        formControl: {
            isRequired: false,
            className: 'nomargin'
        },
        labelClass: 'title-filters'
    },
    subModuleId: {
        select: {
            id: 'subModuleId',
            inputName: 'Submódulo',
            style: selectStyle
        },
        formControl: {
            isRequired: false,
            className: 'nomargin'
        },
        labelClass: 'title-filters'
    },
}

const inputStyle = {
    borderRadius: "8px",
    border: "1px solid var(--gray-400, #A0AEC0)"
}

export const customInputsTraceability = {
    username: {
        input: {
            id: 'username',
            inputName: 'Nombre de usuario',
            style: inputStyle,
        },
        formControl: {
            isRequired: false,
            className: 'nomargin'
        },
        classLabel: "title-filters"
    }
}