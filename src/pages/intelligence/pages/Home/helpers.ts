const selectStyle = {
  borderRadius: "8px",
  border: "1px solid var(--gray-400, #A0AEC0)",
  background: "var(--gray-200, #E2E8F0)"
};

export const customSelectsFilterDashboard = {
  bankingSector: {
    id: "bankingSector",
    placeholder: "Sector Bancario",
    style: selectStyle
  },
  bankingEntityId: {
    select: {
      id: "bankingEntityId",
      inputName: "Entidad Bancaria",
      style: selectStyle
    },
    formControl: {
      isRequired: false,
      className: "nomargin"
    },
    labelClass: 'title-filters',
    hiddenPlaceholder: false
  },
  agreementTypeId: {
    select: {
      id: "agreementTypeId",
      inputName: "Tipo de Pacto",
      style: selectStyle
    },
    formControl: {
      isRequired: true,
      className: "nomargin"
    },
    labelClass: 'title-filters',
    hiddenPlaceholder: true
  },
  personTypeId: {
    select: {
      id: "personTypeId",
      inputName: "Tipo Persona",
      style: selectStyle
    },
    formControl: {
      isRequired: true,
      className: "nomargin"
    },
    labelClass: 'title-filters',
    hiddenPlaceholder: true
  },
  top: {
    select: {
      id: "top",
      inputName: "Top",
      style: selectStyle
    },
    formControl: {
      isRequired: true,
      className: "nomargin"
    },
    labelClass: 'title-filters',
    hiddenPlaceholder: true
  },
  currencyId: {
    select: {
      id: "currencyId",
      inputName: "Moneda",
      style: selectStyle
    },
    formControl: {
      isRequired: true,
      className: "nomargin"
    },
    labelClass: 'title-filters',
    hiddenPlaceholder: true
  },
  typeTransaction: {
    select: {
      id: "typeTransaction",
      inputName: "Tipo Transacción",
      style: selectStyle
    },
    formControl: {
      isRequired: true,
      className: "nomargin"
    },
    labelClass: 'title-filters',
    hiddenPlaceholder: true
  },
};

export const getCompleteStringDate = () => {
  const fecha = new Date();
  const ano = fecha.getFullYear();
  const mes = ('0' + (fecha.getMonth() + 1)).slice(-2);
  const dia = ('0' + fecha.getDate()).slice(-2);
  const segundos = ('0' + fecha.getSeconds()).slice(-2);
  const milisegundos = ('00' + fecha.getMilliseconds()).slice(-3);
  return ano + mes + dia + segundos + milisegundos;
}