import './MultiSelectIF.css'

const createGroup = (groupName: string, options: any, setValue: any, formik: any, nameInput: string) => {
  return {
    label: (() => {
      return (
        <>
          {
            groupName && <div
              className="custom-btn-select-all"
              onClick={() =>
                setValue((prevValue: any[]) => {
                  const existingValues = prevValue.map(item => item.value);
                  // @ts-expect-error: la libreria tiene un tipado especifico pero yo le estoy pasando otro para que pueda funcionar la multi seleccion.
                  const opntionsValues = options.filter((grpOpt) => !existingValues.includes(grpOpt.value));
                  const fData = [...prevValue, ...opntionsValues]
                  formik.setFieldValue(nameInput, fData);
                  return fData;
                })
              }
            >
              {groupName}
            </div>
          }
        </>
      );
    })(),
    options: options
  };
};


export default createGroup