import React from 'react';
import Select from 'react-select';
import './MultiSelectIF.css';

interface Props {
    options: any
    value: any
    onChange: any
    id?: string
    className?: string
    placeholder?: string
    isDisabled?: boolean
    isMulti?: boolean
    closeMenuOnSelect?: boolean
}

const MultiSelectIF: React.FC<Props> = ({ options, value, onChange, id, className, placeholder = "Seleccionar...", isDisabled, isMulti = true, closeMenuOnSelect = false }) => {
    return (
        <Select
            id={id}
            onChange={onChange}
            closeMenuOnSelect={closeMenuOnSelect}
            isMulti={isMulti}
            placeholder={placeholder}
            options={options}
            value={value}
            className={className}
            isDisabled={isDisabled}
        />
    )
}

export default MultiSelectIF