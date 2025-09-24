import { Select, SystemCSSProperties } from '@chakra-ui/react';

interface SelectOptions {
    value?: string,
    description?: string
}
interface SelectCommonsProps {
    variant?: string,
    style?: SystemCSSProperties,
    onChangeMethod?: any,
    onChange?: any,
    options?: SelectOptions[]
    placeholder?: string
    id?: string
    value?: string,
    defaultValue?: string
    isDisabled?: boolean
    note?: string
    size?: string
    iconSize?: string
    css?: any
    bg?: string
}

export const SelectCommons = (
    props: SelectCommonsProps
) => {
    const { variant, style, onChangeMethod, onChange, options, placeholder, id, value, defaultValue, isDisabled, note, css, size, iconSize, bg } = props;
    return (
        <Select
            variant={variant}
            style={style}
            onChange={onChangeMethod ? onChangeMethod : onChange}
            placeholder={placeholder}
            id={id}
            value={value}
            defaultValue={defaultValue}
            isDisabled={isDisabled}
            css={css}
            size={size}
            iconSize={iconSize}
            bg={bg}
        >
            {
                options?.map((options: SelectOptions) => (
                    <option key={options.value} value={options.value}>{options.description}</option>
                ))
            }
            {/* Nota final */}
            {note && (
                <option disabled value={note} style={{ color: "#F56565", fontSize: "10px", fontWeight: 400, padding: "5px", display: "inline-block" }}>
                    {note}
                </option>
            )}
        </Select>
    )
}
