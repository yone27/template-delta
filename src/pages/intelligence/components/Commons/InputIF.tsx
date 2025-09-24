import { FormControl, FormErrorMessage, FormLabel, Input, InputGroup } from '@chakra-ui/react'

interface Props {
    formik?: any
    input?: any
    formControl?: any
    onChange?: any
    max?: number
    classLabel?: string
}

const InputIF: React.FC<Props> = ({ formik, input, formControl, onChange, max, classLabel }) => {
    return (
        <FormControl
            className={formControl?.className || 'input-field'}
            isRequired={formControl?.isRequired}
            isInvalid={Boolean(formik.touched[input?.id] && formik.errors[input?.id])}
        >
            {
                !input?.noTitle && (
                    <FormLabel variant="subTitleCreate" className={classLabel ? classLabel : ''}>
                        {input?.inputName}
                    </FormLabel>
                )
            }
            <InputGroup>
                <Input
                    type={input?.type || 'text'}
                    placeholder={input?.inputName || input?.placeholder}
                    id={input?.id}
                    variant={input?.variant}
                    max={max ? max : ''}
                    maxLength={input?.maxLength}
                    className={input?.className || input?.type === 'date' ? '' : 'classic'}
                    onChange={onChange}
                    {...formik.getFieldProps(input?.id)}
                    style={input?.style}
                />
            </InputGroup>
            {Boolean(formik.errors[input?.id]) && (
                <FormErrorMessage>
                    {formik.errors[input?.id]}
                </FormErrorMessage>
            )}
        </FormControl>
    )
}

export default InputIF