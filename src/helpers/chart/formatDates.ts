import moment from 'moment/moment';
import 'moment/locale/es';

export const getDateFormat = ( valueTemporality: 'Day' | 'Month' | 'Week' | 'Custom', date: string ) => {
    if( valueTemporality === 'Month') {
        return moment(date, 'YYYY-MM').format('MMM');
    } else if (valueTemporality === 'Day') {
        return moment(date, 'YYYY-MM-DD').format('ddd');
    } else if (valueTemporality === 'Week') {
        return date.slice(5);
    } else {
        return date;
    }
}