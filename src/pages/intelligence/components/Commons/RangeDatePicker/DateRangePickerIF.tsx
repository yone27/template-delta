import { Box, Button, Text } from "@chakra-ui/react";
import { DateRangePicker } from "@umakantp/react-date-range";
import "@umakantp/react-date-range/dist/styles.css"; // main style file
import "@umakantp/react-date-range/dist/theme/default.css"; // theme css file
import { es } from "date-fns/locale";
import moment from "moment";
import { useEffect, useRef } from "react";
import useDevice from "@/hooks/useDevice";
import './DateRangePickerIF.css';
const locales = { es };

interface Props {
  onchange: any
  state: any
  mostrarPicker: boolean
  toggleMostrarPicker: any
  setMostrarPicker: any
  minDate: Date
  maxDate: Date
  isDisabled?: boolean,
  id?: string,
  buttonSubmit?: boolean,
  customDashboardButton?: boolean,
  handleSubmit?: any
  children?: any
  className?: string
  mt?: string
}

const DateRangePickerIF: React.FC<Props> = ({ mt, onchange, state, mostrarPicker, toggleMostrarPicker, setMostrarPicker, minDate, maxDate, isDisabled, buttonSubmit, handleSubmit, children, customDashboardButton, className }) => {
  const dateRangePickerRef = useRef<HTMLDivElement>(null);
  const dateTextPickerRef = useRef<HTMLDivElement>(null);
  const { isPc, isXl } = useDevice();

  useEffect(() => {
    // cambiando idioma manual
    const buttonsEs = document.querySelectorAll('.rdrStaticRange .rdrStaticRangeLabel')
    const inputsEs = document.querySelectorAll('.rdrInputRange span')
    inputsEs.forEach(item => {
      switch (item.textContent) {
        case 'days up to today':
          item.textContent = 'Días hasta hoy'
          break;
        case 'days starting today':
          item.textContent = 'Días a partir de hoy'
          break;
        default:
          break;
      }
    })
    buttonsEs.forEach(item => {
      switch (item.textContent) {
        case 'Today':
          item.textContent = 'Hoy'
          break;
        case 'Yesterday':
          item.textContent = 'Ayer'
          break;
        case 'This Week':
          item.textContent = 'Esta Semana'
          break;
        case 'Last Week':
          item.textContent = 'Semana Pasada'
          break;
        case 'This Month':
          item.textContent = 'Este Mes'
          break;
        case 'Last Month':
          item.textContent = 'Mes Pasado'
          break;
        default:
          break;
      }

    })

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dateRangePickerRef.current &&
        !dateRangePickerRef.current.contains(event.target as Node)
        // dateTextPickerRef.current &&
        // !dateTextPickerRef.current.contains(event.target as Node)
      ) {
        setMostrarPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      {
        customDashboardButton
          ? <Text
            style={{
              color: '#00568E',
              fontSize: className === "outline-date-input" ? "16px" : '12px',
              fontWeight:  className === "outline-date-input" ? "bold" : '400',
              lineHeight: '18px',
              textAlign: 'start',
              width: className === "outline-date-input" ? "auto" : '155px',
              padding: className === "outline-date-input" ? "2px 20px" : '2px 10px',
              height: className === "outline-date-input" ? "2.5rem" : '25px',
              marginTop: className === "outline-date-input" ? "0px" : isPc ? 2.8 : isXl ? 1.8 : 0,
              border: '1px solid rgb(49, 130, 206)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              display: className === "outline-date-input" ? "flex" : "inline-block",
              justifyContent: className === "outline-date-input" ? "center" : "",
              alignItems: className === "outline-date-input" ? "center" : "",
            }}
            mt={mt}
            onClick={isDisabled ? null : toggleMostrarPicker}
            ref={dateTextPickerRef}
            cursor={'pointer'}
            borderRadius={'8px'}
            className={`${className && className} ${isDisabled && "textDisabled"} calendar-filter-chart`}
          >{`${moment(state[0].startDate).format('YYYY-MM-DD')} | ${moment(state[0].endDate).format('YYYY-MM-DD')}`}</Text>
          : ''
      }
      {
        children
      }
      <Box className={`${mostrarPicker ? 'boxVisible' : 'boxHidden'}`}>
        <Box ref={dateRangePickerRef} className="container-calendarRange">
          <DateRangePicker
            ranges={state}
            onChange={onchange}
            months={2}
            direction="horizontal"
            locale={locales['es']}
            minDate={minDate}
            maxDate={maxDate}
            rangeColors={['#00568E']}
          />
          {
            buttonSubmit &&
            <Button
              variant="action"
              position={'absolute'}
              bottom={'10px'}
              left={'10px'}
              height={'auto'}
              fontSize={'16px'}
              padding={'2px !important'}
              onClick={handleSubmit}
              width={'70px'}
              isDisabled={isDisabled}
              css={{
                ':hover': {
                  background: '#1A73AD'
                }
              }}
            >
              Enviar
            </Button>
          }
        </Box>
      </Box>
    </>
  );
};

export default DateRangePickerIF;
