import moment from "moment";

export const MULTI_MONTH_RANGES_INITIAL = [
  {
    from: moment().subtract(4, 'months').startOf('month').format('YYYY-MM-DD'),
    to: moment().subtract(4, 'months').endOf('month').format('YYYY-MM-DD')
  },
  {
    from: moment().subtract(3, 'months').startOf('month').format('YYYY-MM-DD'),
    to: moment().subtract(3, 'months').endOf('month').format('YYYY-MM-DD')
  },
  {
    from: moment().subtract(2, 'months').startOf('month').format('YYYY-MM-DD'),
    to: moment().subtract(2, 'months').endOf('month').format('YYYY-MM-DD')
  },
  {
    from: moment().subtract(1, 'months').startOf('month').format('YYYY-MM-DD'),
    to: moment().subtract(1, 'months').endOf('month').format('YYYY-MM-DD')
  },
  {
    from: moment().startOf('month').format('YYYY-MM-DD'),
    to: moment().endOf('month').format('YYYY-MM-DD')
  }
]

export const TRANSACTION_TYPE_INITIAL = "2"

export const PERSON_TYPE_INITIAL = ""

export const SELECTED_CURRENCY_ALLOCATION_BCV_INITIAL = {
  value: "2",
  description: "Intervención Cambiaria"
}


type DateRange = {
  from: string;
  to: string;
};

export function sortDateRanges(ranges: DateRange[]): DateRange[] {
  return [...ranges].sort((a, b) => {
    const dateA = new Date(a.from).getTime();
    const dateB = new Date(b.from).getTime();
    return dateA - dateB;
  });
}
