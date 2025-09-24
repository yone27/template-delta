import { Api } from "../../../api";
import { setToastInfo } from "../commons/commonsSlice";

export const promisesUtilMethod = (
    mappedArray: {setLoadingMethod: any,setMethod: any, apiURL: any, component: any, accountingAccount?: string}[], 
    dispatch: any, 
    params: any 
) => {
    try {
        mappedArray.map( mapped => {
            dispatch(mapped.setLoadingMethod(true));
            const paramsGet = mapped.accountingAccount ? {params:{...params, accountingAccount: mapped.accountingAccount}}: {params}
            Api.get(mapped.apiURL, paramsGet).then( result => {
                if (result.status === 200) {
                        dispatch(mapped.setMethod(result.data));
                        dispatch(mapped.setLoadingMethod(false));
                } else {
                    dispatch( setToastInfo({
                        showToast: true,
                        messageToast: {
                            title: 'Error',
                            description: `Ocurrió un error obteniendo información de ${mapped.component}, intente nuevamente.`,
                            status: 'error'
                        }
                    }));
                }
            }).catch( () => {
                dispatch( setToastInfo({
                    showToast: true,
                    messageToast: {
                        title: 'Error',
                        description: `Ocurrió un error obteniendo información de ${mapped.component}, intente nuevamente.`,
                        status: 'error'
                    }
                }));
            })
        });
    } catch (error) {
        dispatch( setToastInfo({
            showToast: true,
            messageToast: {
                title: 'Error',
                description: `Ocurrió un error obteniendo información para el cliente, intente nuevamente.`,
                status: 'error'
            }
        }));
    }
}