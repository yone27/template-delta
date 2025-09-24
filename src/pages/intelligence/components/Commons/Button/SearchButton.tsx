import { Button, Icon, Interpolation } from "@chakra-ui/react";
import { CSSProperties } from "react";
import { AiOutlineSearch, AiOutlineReload } from "react-icons/ai";

interface SearchButton {
    bgColor?: string,
    gap?: string,
    alignContent?: string,
    onClick?: any,
    css?: Interpolation<any>
    widthButton?: string,
    widthIcon?: string,
    heightIcon?: string,
    color?: string,
    icon?: any,
    isText?: boolean
    textButton?: string
    disabled?: boolean,
    style?: CSSProperties
    className?: string,
    isIcon?: boolean,
    isReset?: boolean
}

export const SearchButton = (props: SearchButton) => {
    const { bgColor, gap, alignContent, onClick, css, widthIcon, heightIcon, color, widthButton, icon, textButton, isText, disabled, style, className, isIcon = true, isReset } = props;
    return (
        <Button
            w={widthButton ? widthButton : "100%"}
            bgColor={bgColor ? bgColor : "#00568E"}
            color={color ? color : "white"}
            alignContent={alignContent ? alignContent : "left"}
            gap={gap ? gap : 2}
            onClick={onClick}
            css={css ? css : ''}
            className={className ? className : ''}
            justifyContent={alignContent ? alignContent : 'center'}
            isDisabled={disabled}
            minW={'auto'}
            style={{
                ...style,
                cursor: 'pointer'
            }}
        >
            {
                isIcon &&
                <Icon
                    as={isReset ? AiOutlineReload : (icon ? icon : AiOutlineSearch)}
                    w={widthIcon ? widthIcon : '20px'}
                    h={heightIcon ? heightIcon : '20px'}
                    color={color ? color : "white"}
                />
            }
            {
                isText ? textButton ? textButton : (isReset ? 'Limpiar' : 'Buscar') : ''
            }
        </Button>
    )
}
