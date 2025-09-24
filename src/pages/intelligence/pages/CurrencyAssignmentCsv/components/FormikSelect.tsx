import Select from 'react-select';
import { useField, useFormikContext } from 'formik';

export const FormikSelect = ({ name, options, placeholder }: any) => {
  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();

  const handleChange = (option: any) => {
    setFieldValue(name, option?.value);
  };

  const selectedOption = (() => {
    for (const group of options) {
      if (group.options) {
        const match = group.options.find((opt: any) => opt.value === field.value);
        if (match) return match;
      } else if (group.value === field.value) {
        return group;
      }
    }
    return null;
  })();

  return (
    <div>
      <Select
        options={options}
        value={selectedOption}
        onChange={handleChange}
        placeholder={placeholder}
      />
      {meta.touched && meta.error && (
        <div style={{ color: 'red', fontSize: '0.8rem' }}>{meta.error}</div>
      )}
    </div>
  );
};
