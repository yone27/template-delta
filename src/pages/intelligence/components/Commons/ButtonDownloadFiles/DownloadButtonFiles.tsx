import { Button, Flex, Image, useCheckboxGroup } from '@chakra-ui/react'
import CustomCheckbox from './CustomButtons'
import './DownloadButtonFiles.css'

const DownloadButtonFiles = (props: any) => {
    const { value, getCheckboxProps } = useCheckboxGroup({
        defaultValue: [],
    })

    const handleDownloadFile = async () => {
        value.forEach(checkboxId => {
            const selectedItem = props.items.find((item: any) => item.value === checkboxId);
            if (selectedItem && typeof selectedItem.function === 'function') {
                selectedItem.function();
            }
        });
    }

    return (
        <Flex>
            <Flex className='container-files-button'>
                {
                    props.items.map((item: any) => (
                        <CustomCheckbox key={item.value} {...getCheckboxProps({ value: item.value, name: item.name })} />
                    ))
                }
            </Flex>
            <Button pr={"4px"} pl={"4px"} isDisabled={value.length === 0 ? true : false} className='button-download-files' isLoading={props.loadingButton} background={"white"} onClick={handleDownloadFile}>
                <Image
                    src="/intelligence/download.svg"
                    alt="Background"
                    objectFit="cover"
                    width={'24px'}
                    height={'24px'}
                />
            </Button>
        </Flex>
    )
}

export default DownloadButtonFiles