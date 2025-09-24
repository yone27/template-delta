import { Api } from "../../../api";
import { setAgreementType, setBankingSector, setBanks, setCountries, setCurrencies, setDocumentTypes, setEconomicDates, setLoadingCommons, setObservationType, setPactClassification, setPaymentMethod, setProfiles, setStatusType, setTransactionType } from "./commonsSlice";

interface BaseUrlCommonsObject {
    name: string,
    baseUrl: string,
    methodSlice: any
}

interface CommonsProps {
    typeCommons: 'banks' | 'documentTypes' | 'currencies' | 'paymentmethod' | 'profiles' | 'pacttype' | 'bankingSector' | 'all'
}

const baseUrlCommons: BaseUrlCommonsObject[] = [
    /* COMMONS START */
    {
        name: 'banks',
        baseUrl: '/common-features/banking-entity',
        methodSlice: setBanks
    },
    {
        name: 'statusType',
        baseUrl: '/common-features/status/',
        methodSlice: setStatusType
    },
    {
        name: 'countries',
        baseUrl: '/common-features/countries',
        methodSlice: setCountries
    },
    {
        name: 'documentTypes',
        baseUrl: '/common-features/document-type',
        methodSlice: setDocumentTypes
    },
    {
        name: 'currencies',
        baseUrl: '/common-features/currency-code/1,2,3,4,5',
        methodSlice: setCurrencies
    },
    {
        name: 'paymentmethod',
        baseUrl: '/common-features/payment-method',
        methodSlice: setPaymentMethod
    },
    {
        name: 'transactiontypes',
        baseUrl: '/common-features/transaction-type',
        methodSlice: setTransactionType
    },
    /* COMMONS END */
    {
        name: 'profiles',
        baseUrl: '/profiles',
        methodSlice: setProfiles
    },
    {
        name: 'pacttype',
        baseUrl: '/common-features/pact-type',
        methodSlice: setAgreementType
    },
    {
        name: 'bankingsector',
        baseUrl: '/financial-entity/banking-sector',
        methodSlice: setBankingSector
    },
    {
        name: 'pactClassification',
        baseUrl: '/common-features/pact-classification',
        methodSlice: setPactClassification
    },
    {
        name: 'observationType',
        baseUrl: '/common-features/observation-type',
        methodSlice: setObservationType
    }
];

export const loadCommons = ( type: CommonsProps ) => {
    return async ( dispatch: any ) => {
        if( type.typeCommons === 'all' ) {
            dispatch(setLoadingCommons(true));
            await Promise.all(baseUrlCommons.map(async (baseUrlObject: BaseUrlCommonsObject) => {
                if( baseUrlObject ) {
                    const {data, status} = await Api.get(
                        baseUrlObject.baseUrl
                    );
                    if( status === 200 ){
                        if(baseUrlObject.name === 'pactClassification'){
                            dispatch(
                               baseUrlObject.methodSlice(data.data.filter((item: any) => item.pactClassificationId !== '6'))
                            );
                        }else{
                            dispatch(
                               baseUrlObject.methodSlice(data.data)
                            );
                        }
                    }
                }
            }))
        } else {
            const baseUrlObject = baseUrlCommons.find( x => x.name === type.typeCommons );
            if( baseUrlObject ) {
                const {data, status} = await Api.get(
                    baseUrlObject.baseUrl
                );
                if( status === 200 ) {
                    dispatch(
                        baseUrlObject.methodSlice(data.data)
                    );
                }
            }
        }
        dispatch(setLoadingCommons(false));
    }
}

export const getAllEconomicDates = () => {
    return async ( dispatch: any ) => {
        try {
            const {data} = await Api.get('/situation-report/available-dates');
            if( data ) {
                dispatch(setEconomicDates(data))
            }
        } catch (error) {
            console.log(error)
        }
    }
}