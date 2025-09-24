import { Box, Flex, Text, useCheckbox } from '@chakra-ui/react'
import { chakra } from '@chakra-ui/react';

const CustomCheckbox = (props: any) => {
    const { state, getCheckboxProps, getInputProps, getLabelProps, htmlProps } =
        useCheckbox(props)

    return (
        <chakra.label
            className={props.className}
            display='flex'
            flexDirection='row'
            alignItems='center'
            gridColumnGap={2}
            maxW='40'
            rounded='lg'
            px={3}
            py={1}
            cursor={props.isDisabled ? 'not-allowed' : 'pointer'}
            opacity={props.isDisabled ? 0.6 : 1}
            {...htmlProps}
        >
            <input {...getInputProps({ disabled: props.isDisabled })} hidden />
            <Flex
                alignItems='center'
                justifyContent='center'
                border='2px solid'
                borderColor='#A0AEC0'
                w={4}
                h={4}
                bg={props.isDisabled ? '#EDF2F7' : 'transparent'}
                {...getCheckboxProps({ disabled: props.isDisabled })}
            >
                {state.isChecked && <Box w={2} h={2} bg={props.isDisabled ? '#A0AEC0' : '#00568E'} />}
            </Flex>
            <Text
                color={'#00568E'}
                {...getLabelProps()}>
                {props.name}
            </Text>
        </chakra.label>
    )
}

export default CustomCheckbox