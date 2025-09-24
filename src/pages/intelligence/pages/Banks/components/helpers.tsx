import * as yup from "yup";
import {
    validationMessages,
    regex,
} from "../../../../../shared";

const inputStyle = {
    borderRadius: "8px",
    border: "1px solid var(--gray-400, #A0AEC0)"
}

const selectStyle = {
    borderRadius: '8px',
    border: '1px solid var(--gray-400, #A0AEC0)',
    background: 'var(--gray-200, #E2E8F0)'
}

export const customInputs = {
    bankingEntity: {
        input: {
            id: 'bankingEntity',
            inputName: 'Nombre de la entidad bancaria',
            style: inputStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    mainOfficeAddress: {
        input: {
            id: 'mainOfficeAddress',
            inputName: 'Dirección de oficina principal',
            style: inputStyle
        }
    },
    email: {
        input: {
            id: 'email',
            inputName: 'Correo electrónico',
            style: inputStyle,
            max: 60
        }
    },
    president: {
        input: {
            id: 'president',
            inputName: 'Presidente',
            style: inputStyle,
            max: 60
        },
        formControl: {
            isRequired: true,
        }
    },
    vicepresident: {
        input: {
            id: 'vicepresident',
            inputName: 'Vicepresidente',
            style: inputStyle,
            max: 60
        },
        formControl: {
            isRequired: true,
        }
    },
    contactPerson: {
        input: {
            id: 'contactPerson',
            inputName: 'Persona de contacto',
            style: inputStyle,
            max: 60
        }
    },
    rif: {
        input: {
            id: 'rif',
            maxLength: 12,
            inputName: 'Rif',
            style: inputStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    codeEntity: {
        input: {
            id: 'codeEntity',
            maxLength: 4,
            inputName: 'Código de la entidad bancaria',
            style: inputStyle
        },
        formControl: {
            isRequired: true,
        }
    },
}
export const customSelects = {
    bankingEntityTypeId: {
        select: {
            id: 'bankingEntityTypeId',
            inputName: 'Tipo de entidad bancaria',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    bankingSectorId: {
        select: {
            id: 'bankingSectorId',
            inputName: 'Sector bancario',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    states: {
        select: {
            id: 'states',
            inputName: 'Estado',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    municipalities: {
        select: {
            id: 'municipalities',
            inputName: 'Municipios',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    parishId: {
        select: {
            id: 'parishId',
            inputName: 'Parroquias',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
    documentType: {
        select: {
            id: 'documentType',
            inputName: 'Parroquias',
            style: selectStyle
        },
        formControl: {
            isRequired: true,
        }
    },
}

// const emailFormat = import.meta.env.VITE_APP_NODE_ENV === 'develop' || import.meta.env.VITE_APP_NODE_ENV === 'staging'
//     ? ["@gmail.com", "@hotmail.com", "@yopmail.com, @sudeban.gob.ve"] : ["@sudeban.gob.ve"];
export const validationSchema = yup.object({
    bankingEntity: yup.string().required(validationMessages.required("Nombre de la entidad bancaria")),
    documentType: yup.string().required(validationMessages.required("Tipo de documento")),
    rif: yup
        .string()
        .required(validationMessages.required("Rif"))
        .matches(
            regex.number,
            validationMessages.onlyNumber("El rif solo debe contener numeros")
        ),
    codeEntity: yup
        .string()
        .required(validationMessages.required("Código de la entidad bancaria"))
        .matches(
            regex.number,
            validationMessages.onlyNumber("Código de la entidad bancaria solo debe contener numeros")
        ),
    email: yup
        .string()
        .nullable()
        .email(validationMessages.required("Debe de ingresar un email valido")),
    bankingEntityTypeId: yup.string().required(validationMessages.required("Tipo de entidad bancaria")),
    bankingSectorId: yup.string().required(validationMessages.required("Sector Bancario")),
    president: yup.string().required(validationMessages.required("Presidente")),
    vicepresident: yup.string().required(validationMessages.required("Vicepresidente")),
    states: yup.string().required(validationMessages.required("Estado")),
    municipalities: yup.string().required(validationMessages.required("Municipios")),
    parishId: yup.string().required(validationMessages.required("Parroquias")),
});

export const paramsClean = (payload: any) => {
    // Array para almacenar las claves de los atributos vacíos
    const keysToDelete: string[] = [];

    // Verificar si phoneNumber está vacío y areaCode está presente, si es así, eliminar areaCode
    if (!payload.phoneNumber && payload.areaCode) {
        keysToDelete.push('areaCode');
    }

    for (const [key, value] of Object.entries(payload)) {
        if (!value || value === '') {
            keysToDelete.push(key);
        }
    }

    // Eliminar las claves vacías del objeto payload
    keysToDelete.forEach(key => delete payload[key]);

    return payload
}

export const CREATE_ROUTE_BANK = "/entidades-bancarias/gestion-de-entidades-bancarias/registro-de-entidad-bancaria"