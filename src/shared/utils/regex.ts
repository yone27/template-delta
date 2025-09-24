/* eslint-disable no-useless-escape */
export const regex = {
    emailFormat: import.meta.env.VITE_APP_NODE_ENV === 'develop' || import.meta.env.VITE_APP_NODE_ENV === 'staging' ?
        /^[a-zA-Z0-9._%+-]+@(gmail.com|hotmail.com|yopmail.com|sudeban.gob.ve)/ : /^[a-zA-Z0-9._%+-]+@(sudeban.gob.ve)/,
    capitalLetter: /[a-zA-Z]/,
    number: /[0-9]/,
    emailSpecialcharacters:/[!@#$%^?¿*_\-\.]/,
    onlyLetters: /^[a-zA-ZñÑáéíóúÁÉÍÓÚ]+$/u,
    phoneNumber: /^(0414|0416|0412|0424|0426|0212)[0-9]{7}$/
};