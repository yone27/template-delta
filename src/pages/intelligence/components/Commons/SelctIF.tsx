import { FormControl, FormErrorMessage, FormLabel, InputGroup } from "@chakra-ui/react";
import { SelectCommons } from ".";
import { TooltipFormatNames } from "./Tootltip/TooltipFormatNames";

const SelectIF = ({ formik, select, formControl, options, onChangeMethod, labelClass, hiddenPlaceholder, isDisabled }: any) => {
    const handleChangeMethod = (event: React.ChangeEvent<HTMLInputElement>) => {
        formik.handleChange(event);
        formik.setFieldValue(
            select.id,
            event.target.value
        );
    }
    const handleChange = onChangeMethod || handleChangeMethod

    return (
        <FormControl
            className={formControl.className || 'input-field'}
            isRequired={formControl.isRequired}
            isInvalid={Boolean(formik.touched[select.id] && formik.errors[select.id])}
        >
            <FormLabel variant="subTitleCreate" className={labelClass ? labelClass : ''} display={'flex'}>
                {
                    TooltipFormatNames(select.inputName, '', '', 1)
                }
            </FormLabel>
            <InputGroup>
                <SelectCommons
                    id={select.id}
                    variant={select.variant || 'filled'}
                    placeholder={hiddenPlaceholder ? undefined : select.inputName || select.placeholder}
                    style={{
                        ...select.style,
                        color: '#333',
                        fontSize: '16px',
                        fontFamily: 'Roboto',
                        fontWeight: 400
                    }}
                    isDisabled={isDisabled}
                    {...formik.getFieldProps(select.id)}
                    onChangeMethod={handleChange}
                    options={options}
                />
            </InputGroup>
            {Boolean(formik.errors[select.id]) && (
                <FormErrorMessage>
                    {formik.errors[select.id]}
                </FormErrorMessage>
            )}
        </FormControl>
    )
}

export default SelectIF