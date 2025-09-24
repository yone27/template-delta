import { Text } from '@chakra-ui/react'
import React from 'react'
// import { RateBCVEntities } from '../../../../../Entities/Commons/RateBCVEntities'

interface Props {
    item: any
}

const currencies = [
    {
        currencyId: '643',
        description: 'Rublo',
        currency_code: 'RUB',
        currency_symbol: '₽',
    },
    {
        currencyId: '980',
        description: 'Lira turca',
        currency_code: 'TRY',
        currency_symbol: '₺',
    },
    {
        currencyId: '840',
        description: 'Dólares Americanos',
        currency_code: 'USD',
        currency_symbol: '$'
    },
    {
        currencyId: '979',
        description: 'Yuan Chino',
        currency_code: 'CNY',
        currency_symbol: '¥'
    },
    {
        currencyId: '978',
        description: 'Euros',
        currency_code: 'EUR',
        currency_symbol: '€',
    }
]

const RateCurrency: React.FC<Props> = ({ item }) => {
    const currency = currencies.find(c => c.currencyId === item.currencyId);
    const formattedRate = item.changeRateBs.toLocaleString("es", { minimumFractionDigits: 2, maximumFractionDigits: 4 });

    return (
        <Text fontSize={'20px'} fontWeight={'700'} lineHeight={'25px'} color="#00568E">
            <span className='bold'>{currency?.currency_symbol} {currency?.currency_code}</span> {formattedRate}
        </Text>
    )
}

export default RateCurrency



