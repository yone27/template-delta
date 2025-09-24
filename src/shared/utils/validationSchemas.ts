/* Metodo que reemplaza letras, underscore y mayusculas por string vacio */
export const replaceCharactersAndSpecialCharacters = (value: any) => {
  return value.replace(/([^\w]+|\s+|[a-z]|[A-Z_])/g, "");
};
export const allowOnlyLetters = (value: any) => {
  return value.replace(/[^a-zA-Z]/g, "");
};
