export const validationMessages = {
  required: (fieldName: string) => `El campo ${fieldName} es requerido.`,
  minLength: (fieldName: string, minLength: number) =>
    `El campo ${fieldName} debe tener al menos ${minLength} caracteres.`,
  maxLength: (fieldName: string, maxLength: number) =>
    `El campo ${fieldName} no debe tener más de ${maxLength} caracteres.`,
  capitalLetter: (fieldName: string) =>
    `El campo ${fieldName} debe contener al menos una letra mayúscula.`,
  number: (fieldName: string) =>
    `El campo ${fieldName} debe contener al menos un número.`,
  onlyNumber: (fieldName: string) =>
    `El campo ${fieldName} solo acepta números.`,
  emailFormat: (fieldName: string, emailFormat: Array<string>) =>
    `El campo ${fieldName} debe contener alguno de los siguientes formatos válidos: ${emailFormat}`,
  passwordFormat: (fieldName: string) =>
    `El campo ${fieldName} debe contener al menos un carácter especial válido ¡, !, #, $, %, ?, ¿, *, _, -, ., @`,
  onlyLetters: (fieldName: string) =>
    `El campo ${fieldName} solo acepta letras.`,
  phoneFormat: (fieldName: string, phoneFormat: Array<string>) =>
    `El campo ${fieldName} debe contener alguno de los siguientes formatos válidos: ${phoneFormat}`,
};
