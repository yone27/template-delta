import { GridItem, Text } from '@chakra-ui/react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch } from '@/store/slices/hooks/hookStore'
import { setTitleHeader } from '@/store'
import './Breadcrumbs.css'
import useDevice from '@/hooks/useDevice'

interface Props {
    url: string
    titleLink: string
    titleHeader?: string
    className?: string
    mb?: string
}

export const Breadcrumbs: React.FC<Props> = ({ url, titleLink, titleHeader, className, mb }) => {
    const { isMobile } = useDevice();
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(setTitleHeader(titleLink));
    }, []);

    return (
        <GridItem zIndex={1000} colSpan={1}  ml={isMobile ? "8px" : "24px"} className={className ? className : ''}>
            <Text
                color="#7A7A7A"
                fontSize={16}
                fontFamily="Roboto"
                marginBottom={mb ? mb : "32px"}
            >
                <Link to={url}>{titleLink}</Link>{" "}
                {titleHeader && (`/ ${titleHeader}`)}
            </Text>
        </GridItem>
    )
}

export default Breadcrumbs