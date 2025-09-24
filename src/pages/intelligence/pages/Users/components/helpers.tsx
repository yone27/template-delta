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
  username: {
    input: {
      id: 'username',
      inputName: 'Nombre de usuario',
      style: inputStyle,
    },
    formControl: {
      isRequired: true,
    }
  },
  firstName: {
    input: {
      id: 'firstName',
      inputName: 'Primer nombre',
      style: inputStyle,
    },
    formControl: {
      isRequired: true,
    }
  },
  secondName: {
    input: {
      id: 'secondName',
      inputName: 'Segundo nombre',
      style: inputStyle,
    },
    formControl: {
      isRequired: false,
    }
  },
  lastName: {
    input: {
      id: 'lastName',
      inputName: 'Primer apellido',
      style: inputStyle,
    },
    formControl: {
      isRequired: true,
    }
  },
  secondLastName: {
    input: {
      id: 'secondLastName',
      inputName: 'Segundo apellido',
      style: inputStyle,
    },
    formControl: {
      isRequired: false,
    }
  }
}
export const customSelects = {
  bankingEntityId: {
    select: {
      id: 'bankingEntityId',
      inputName: 'Tipo de entidad bancaria',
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
      style: selectStyle,
    },
    formControl: {
      isRequired: true,
    }
  },
}

export const customSelectsFilterUser = {
  bankingEntityId: {
    select: {
      id: 'bankingEntityId',
      inputName: 'Entidad bancaria',
      style: selectStyle
    },
    formControl: {
      isRequired: false,
      className: 'nomargin'
    },
    labelClass: 'title-filters'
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
}

export const customInputsFilterUser = {
  username: {
    input: {
      id: 'username',
      inputName: 'Correo electrónico',
      style: inputStyle,
    },
    formControl: {
      isRequired: false,
      className: 'nomargin'
    },
    classLabel: "title-filters"
  }
}

const emailFormat = import.meta.env.VITE_APP_NODE_ENV === 'develop' || import.meta.env.VITE_APP_NODE_ENV === 'staging'
? ["@gmail.com", "@hotmail.com", "@yopmail.com, @sudeban.gob.ve"] : ["@sudeban.gob.ve"];
export const validationSchema = yup.object({
  username: yup
    .string()
    .required(validationMessages.required("Email"))
    // .email(validationMessages.required("Debe de ingresar un email valido")),
    .matches(
      regex.emailFormat,
      validationMessages.emailFormat("Usuario", emailFormat)
    ),
  bankingEntityId: yup
    .string()
    .required(validationMessages.required("Nombre de la entidad bancaria")),
  firstName: yup
    .string()
    .required(validationMessages.required("Primer nombre"))
    .matches(
      regex.onlyLetters,
      validationMessages.onlyLetters("Primer nombre")
    ),
  secondName: yup
    .string()
    .matches(
      regex.onlyLetters,
      validationMessages.onlyLetters("Segundo nombre")
    ),
  lastName: yup
    .string()
    .required(validationMessages.required("Primer apellido"))
    .matches(
      regex.onlyLetters,
      validationMessages.onlyLetters("Primer apellido")
    ),
  secondLastName: yup
    .string()
    .matches(
      regex.onlyLetters,
      validationMessages.onlyLetters("Segundo apellido")
    ),
  document: yup
    .string()
    .required(validationMessages.required("Documento de identidad"))
    .matches(
      regex.number,
      validationMessages.onlyNumber("Documento de identidad")
    ),
  phone: yup
    .string()
    .required(validationMessages.required("Número de teléfono"))
    /*       .matches(
            regex.phoneNumber,
            validationMessages.phoneFormat("Número de teléfono", phoneFormat)
          ) */
    .matches(
      regex.number,
      validationMessages.onlyNumber("Número de teléfono")
    ),
  profileId: yup.string().required(validationMessages.required("Perfil")),
  isActiveOtp: yup.boolean().nullable(),
});
