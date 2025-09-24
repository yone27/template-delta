import { DownloadIcon } from '@chakra-ui/icons'
import { IconButton, Menu, MenuButton, MenuItem, MenuList, Spinner, Tooltip } from '@chakra-ui/react'

interface Props {
    items: {
        value: string;
        idTransaction: string;
        name: string;
        downloadFile: () => void;
    }[];
    loading: boolean,
}

const DownloadFilesChart: React.FC<Props> = ({ items, loading }) => {
    return (
        <Menu>
            <Tooltip placement="bottom" bg={'#3182CE'}>
                <MenuButton
                    aria-label="download"
                    color={'#3182CE'}
                    height={"24px"}
                    colorScheme={'#3182CE'}
                    border="0.50px #3182CE solid"
                    borderRadius="6"
                    as={IconButton}
                    icon={loading ? <Spinner size="sm" color="#3182CE" /> : <DownloadIcon />}
                    isDisabled={loading}
                    bg={'none'}
                    css={{
                        ':hover': {
                            background: 'var(--chakra-colors-gray-200)'
                        }
                    }}>
                </MenuButton>
            </Tooltip>
            <MenuList zIndex={50}>
                {
                    items?.map((item) => (
                        <MenuItem key={item.value} onClick={item.downloadFile}>{item.name}</MenuItem>
                    ))
                }
            </MenuList>
        </Menu>
    )
}

export default DownloadFilesChart