export const removeProps = (obj: any, props: string[]) => {
    const newObj = { ...obj };
    props.forEach(prop => delete newObj[prop]);
    return newObj;
};

export const convertirFecha = (fechaStr: string): Date => {
  const [dia, mes, año] = fechaStr.split("-").map(Number);
  return new Date(año, mes - 1, dia); 
};