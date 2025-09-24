import { Button, Image, Text } from "@chakra-ui/react"
import useDevice from "@/hooks/useDevice";
import './DownloadButton.css'

interface DownloadButtonProps {
    buttonText?: string,
    buttonIcon?: any,
    variant?: string,
    color?: string,
    iconWidth?: string,
    buttonWidth?: string,
    iconHeight?: string,
    onClick?: any,
    loading?: boolean
}

export const DownloadButton = (props: DownloadButtonProps) => {
    const { buttonIcon, buttonText, variant, color, iconHeight, iconWidth, onClick, loading, buttonWidth } = props;
    const { isMobile } = useDevice();

    return (
        <Button
            variant={variant ? variant : 'outline'}
            color={color ? color : '#00568E'}
            colorScheme={color ? color : '#00568E'}
            width={buttonWidth ? buttonWidth : '100%'}
            onClick={onClick}
            isLoading={loading}
            className="animate__animated animate__fadeIn animate__normal btn-donwload"
            css={{
                ':hover': {
                    background: 'initial !important'
                }
            }}
        >
            <Text
                variant={'textMedium'}
                ml={isMobile ? '10px' : ''}
            >
                {buttonText ? buttonText : 'Descargar'}
            </Text>
            {buttonIcon ? buttonIcon
                :
                <Image
                    src="/intelligence/download.svg"
                    alt="Background"
                    objectFit="cover"
                    width={iconWidth ? iconWidth : '36px'}
                    height={iconHeight ? iconHeight : '36px'}
                />
            }
        </Button>
    )
}
