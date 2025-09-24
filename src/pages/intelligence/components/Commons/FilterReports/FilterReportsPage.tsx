import { Search2Icon, StarIcon } from '@chakra-ui/icons'
import { Box, Button, Input } from '@chakra-ui/react'
import './style.css'
import useDevice from '@/hooks/useDevice'

interface Props {
    setFilterInput: React.Dispatch<React.SetStateAction<string>>
    setStartSelect?: React.Dispatch<React.SetStateAction<boolean>>
    startSelect?: boolean
}

const FilterReportsPage: React.FC<Props> = ({ startSelect, setFilterInput, setStartSelect }) => {
    const { isMobile } = useDevice();
    const flexDir = isMobile ? 'column' : 'row'
    const hanldeClick = () => {
        if (setStartSelect)
            setStartSelect(!startSelect)
    }

    return (
        <Box display={'flex'} flexDirection={flexDir} >
            <Box mr={"16px"} display={'flex'}>
                <Input
                    bg={"white"}
                    placeholder="Buscar"
                    variant="readonly"
                    mr={'15px'}
                    onChange={(e) => { setFilterInput(e.target.value) }}
                />
                <Button
                    className='commons-btn primary mr0'
                    leftIcon={<Search2Icon />}
                >
                </Button>
            </Box>
            {
                setStartSelect &&
                <Button
                    className={`commons-btn ${startSelect ? 'primary' : 'disabled'}`}
                    color={'#A0AEC0'}
                    leftIcon={<StarIcon />}
                    mr={"16px"}
                    onClick={hanldeClick}
                    marginBottom={{ base: "16px", md: "16px", lg: '0px' }}
                    disabled={startSelect ? false : true}
                >
                    Favoritos
                </Button>
            }
        </Box>
    )
}

export default FilterReportsPage