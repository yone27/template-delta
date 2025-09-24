import DatePicker from "react-widgets/DatePicker";
import "react-widgets/styles.css";
import Localization from 'react-widgets/esm/Localization';
import { DateLocalizer } from 'react-widgets/IntlLocalizer';
import { FormControl, FormErrorMessage } from "@chakra-ui/react";
import './DatePickerIF.css'

interface Props {
    formik: any
    min?: Date
    max?: Date
    defaultValue?: Date
    value?: Date
    placeholder: string
    className?: string
    id: string
    disabled?: boolean
}

const DatePickerIF: React.FC<Props> = ({ formik, min, max, placeholder, id, disabled, defaultValue, className, value }) => {
    const datePickersStandarization = () => {
        const buttonTemp = document.querySelectorAll('.rw-calendar-btn-today.rw-calendar-btn.rw-btn')
        for (let index = 0; index < buttonTemp.length; index++) {
            buttonTemp[index].innerHTML = 'Hoy';
        }
    }

    const handleClick = () => {
        datePickersStandarization()
    }

    return (
        <Localization date={new DateLocalizer({ culture: 'es', firstOfWeek: 1 })}>
            <FormControl
                className={className ? className : "input-field"}
                isInvalid={Boolean(
                    formik.errors[id]
                )}
            >
                <DatePicker
                    id={id}
                    onChange={(event: any) => {
                        formik.setFieldValue(
                            id,
                            event.toISOString().split("T")[0]
                        );
                    }}
                    onClick={handleClick}
                    placeholder={placeholder}
                    className={`custom-input-datepicker ${className}`}
                    max={max}
                    min={min}
                    disabled={disabled}
                    defaultValue={defaultValue}
                    value={value}
                />
                {Boolean(formik.errors[id]) && (
                    <FormErrorMessage>
                        {formik.errors[id]}
                    </FormErrorMessage>
                )}
            </FormControl>
        </Localization>
    )
}

export default DatePickerIF