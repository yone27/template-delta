import { Card } from '@chakra-ui/card';
import { SimpleGrid, Text } from '@chakra-ui/layout';
import useDevice from '@/hooks/useDevice';
import { useGetRateCurrenciesBCVQuery } from '@/store/slices/rateBCV/rateBCVRTK';
import { SpinnerLoading } from '../Loading/SpinnerLoading';
import './ExchangeRateCurrencies.css';
import RateCurrency from './RateCurrency';
import { useEffect, useState } from 'react';

const ExchangeRateCurrencies = () => {
    const { isMobile } = useDevice();
    const { data, isLoading } = useGetRateCurrenciesBCVQuery()
    const date = new Date();
    const [time, setTime] = useState('');

    useEffect(() => {
        const timer = setInterval(() => {
            const currentDate = new Date();
            const formattedTime = formatDate(currentDate);
            setTime(formattedTime);
        }, 1000);

        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <Card p={5} background={"#F3FBFF"} className='currency-rate' w={'100%'}>
            <SimpleGrid display={'flex'} columns={3} flexDirection={isMobile ? 'column' : 'row'} alignItems={'center'} justifyContent={'space-around'}>
                {
                    isLoading
                        ? <SpinnerLoading text="Cargando..." />
                        : <>
                            <Text>
                                <span className='bold' color='#00568E'>Tipo de cambio BCV:</span>
                            </Text>
                            {data?.map((item, index) => <RateCurrency key={index} item={item} />)}
                            <Text
                                style={{
                                    background: '#A0AEC0',
                                    width: '1px',
                                    height: '32px',
                                }}
                            />
                            <Text
                                variant={'textBoldBig'}
                                color={'#4A5568'}
                            >
                                {
                                    date.getDate() + '/' + (date.getMonth() + 1) + '/' + date.getFullYear()
                                }
                            </Text>
                            <Text
                                variant={'textBoldBig'}
                                color={'#4A5568'}
                            >
                                {time}
                            </Text>
                        </>
                }
            </SimpleGrid>
        </Card >
    )
}

const formatDate = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    return `${formattedHours}:${formattedMinutes} ${ampm}`;
};

export default ExchangeRateCurrencies