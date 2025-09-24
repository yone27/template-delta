import { Box, Button, IconButton, Input, InputGroup, InputRightElement, Menu, MenuButton, MenuButtonProps, MenuItemOption, MenuList, MenuOptionGroup } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { FaRegSquareCheck } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import './MultiSelectMordern.css'

const MultiSelectMenu = (props: MultiSelectMenuProps): JSX.Element => {
    const {
        label,
        options = [],
        onChange,
        value,
        buttonProps,
        textAlignButton,
        widthButton,
        onSubmit,
        isFilterActive,
        isFilterAll,
        minW,
        buttonClassName,
        loading,
        disabledSubmitButton,
        customOnCancel,
        isDisableButtonMenu,
        maxH = "auto",
        maxW = "auto"
    } = props;

    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
    const [filter, setFilter] = useState("");
    const [filteredOptions, setFilteredOptions] = useState(options);
    const [allSelected, setAllSelected] = useState(false);

    const handleToggleSelectAll = () => {
        if (allSelected) {
            setSelectedOptions([]);
            onChange?.([]);
        } else {
            const allValues = filteredOptions.map(option => option.value);
            setSelectedOptions(allValues);
            onChange?.(allValues);
        }
        setAllSelected(!allSelected);
    };

    useEffect(() => {
        if (filter.trim() === "") {
            setFilteredOptions(options);
        } else {
            setFilteredOptions(
                options.filter((option) =>
                    option.label.toLowerCase().includes(filter.toLowerCase())
                )
            );
        }
    }, [filter, options]);

    useEffect(() => {
        setSelectedOptions(value || []);
    }, [value]);

    useEffect(() => {
        const allVisibleValues = filteredOptions.map(o => o.value);
        const allMatch = allVisibleValues.length > 0 && allVisibleValues.every(v => selectedOptions.includes(v));
        setAllSelected(allMatch);
    }, [selectedOptions, filteredOptions]);

    const handleSelectionChange = (values: string[]) => {
        // const filteredValues = values.filter((value) => value.length > 0);
        setSelectedOptions(values);
        onChange?.(values);
    };

    return (
        <Menu closeOnSelect={false}>
            {({ onClose }) => (
                <Box className={buttonClassName}>
                    <MenuButton
                        type="button"
                        as={IconButton}
                        backgroundColor={"#e2e8f0"}
                        color={"#333"}
                        borderColor={"#a0aec0"}
                        borderWidth={1}
                        py={"6px"}
                        pl={4}
                        pr={"35px"}
                        borderRadius="8px"
                        fontWeight={400}
                        _focus={{
                            outline: "none"
                        }}
                        textAlign={textAlignButton ? textAlignButton : "left"}
                        width={widthButton && widthButton}
                        {...buttonProps}
                        position={"relative"}
                        display="flex"
                        isDisabled={isDisableButtonMenu}
                    >
                        {`${label}${selectedOptions.length > 0 ? ` (${selectedOptions.length})` : ""
                            }`}
                        <Box position={"absolute"} top={3} right={3}>
                            <IoIosArrowDown />
                        </Box>
                    </MenuButton>
                    <MenuList minW={minW} maxW={maxW} maxH={maxH} overflowY={"auto"}>
                        {
                            isFilterActive && <Box px={2} py={2}>
                                <InputGroup size="sm" mx={0} className="asdasd">
                                    <Input
                                        placeholder="Filtrar..."
                                        value={filter}
                                        onChange={(e) => setFilter(e.target.value)}
                                    />
                                    <InputRightElement pointerEvents="none">
                                        <FaSearch color="gray" />
                                    </InputRightElement>
                                </InputGroup>
                            </Box>
                        }
                        {
                            isFilterAll && filteredOptions.length > 0 && (
                                <Box px={2} py={1}>
                                    <Button
                                        size="sm"
                                        width="100%"
                                        onClick={handleToggleSelectAll}
                                        isDisabled={loading}
                                    >
                                        {allSelected ? "Deseleccionar todo" : "Seleccionar todo"}
                                    </Button>
                                </Box>
                            )
                        }
                        <MenuOptionGroup
                            maxHeight={"150px"}
                            overflowY={"auto"}
                            css={{
                                "&::-webkit-scrollbar": {
                                    width: "6px",
                                    height: "6px",
                                },
                                "&::-webkit-scrollbar-thumb": {
                                    backgroundColor: "#CBD5E0",
                                    borderRadius: "8px",
                                },
                            }}
                            title={undefined}
                            value={selectedOptions}
                            type="checkbox"
                            /* eslint-disable @typescript-eslint/ban-ts-comment */
                            // @ts-ignore Arguments type is just wrong upstream.
                            onChange={(values: any) => handleSelectionChange(values)}
                        >
                            {filteredOptions.length === 0 ?
                                <Box
                                    whiteSpace={"nowrap"}
                                    px={2}
                                    py={4}
                                    textAlign={"center"}
                                    color={"#333"}
                                >
                                    No existen coincidencias.
                                </Box>
                                : filteredOptions.map((option) => {
                                    const isSelected = selectedOptions.includes(option.value);

                                    return (
                                        <MenuItemOption
                                            key={`multiselect-menu-${option.value}`}
                                            value={option.value}
                                            icon={null}
                                            whiteSpace={"nowrap"}
                                            isDisabled={loading}
                                        >
                                            <Box
                                                display={"flex"}
                                                alignItems={"center"}
                                                flex={1}
                                                textOverflow={"clip"}
                                            >
                                                {isSelected ? (
                                                    <FaRegSquareCheck style={{ marginRight: "8px" }} />
                                                ) : (
                                                    <MdOutlineCheckBoxOutlineBlank style={{ marginRight: "8px" }} />
                                                )}
                                                {option.label}
                                            </Box>
                                        </MenuItemOption>
                                    );
                                })}
                        </MenuOptionGroup>
                        {
                            (onSubmit && filteredOptions.length) ?
                                <Box textAlign={"center"} display={"flex"} gap={"10px"} justifyContent={"center"} alignItems={"center"} my={"10px"}>
                                    <Button
                                        variant={'outline'}
                                        bg={"#00568E"}
                                        borderRadius={6}
                                        color={"white"}
                                        isDisabled={loading}
                                        disabled
                                        padding={"0px 24px"}
                                        css={{
                                            ':hover': {
                                                background: '#1A73AD',
                                                color: 'white',
                                                cursor: 'pointer'
                                            },
                                        }}
                                        onClick={() => {
                                            setSelectedOptions([]);
                                            onClose();
                                            if (customOnCancel) {
                                                customOnCancel()
                                            }
                                        }}>Cancelar</Button>
                                    <Button
                                        variant={'outline'}
                                        isDisabled={loading || disabledSubmitButton}
                                        isLoading={loading}
                                        bg={"#00568E"}
                                        borderRadius={6}
                                        color={"white"}
                                        padding={"0px 24px"}
                                        css={{
                                            ':hover': {
                                                background: '#1A73AD',
                                                color: 'white',
                                                cursor: 'pointer'
                                            },
                                        }}
                                        onClick={onSubmit}>Aceptar</Button>
                                </Box>
                                : null
                        }
                    </MenuList>
                </Box>
            )}
        </Menu>
    );
};

MultiSelectMenu.displayName = "MultiSelectMenu";

export type MultiSelectMenuProps = {
    label: string;
    minW?: string;
    loading?: boolean;
    isFilterAll?: boolean;
    isDisableButtonMenu?: boolean;
    disabledSubmitButton?: boolean;
    buttonClassName?: string;
    customOnCancel?: any;
    isFilterActive?: boolean;
    options?: { value: any; label: any }[];
    onChange?: (selectedValues: string[]) => void;
    onSubmit?: () => void;
    value?: string[];
    buttonProps?: MenuButtonProps;
    textAlignButton?: "left" | "right" | "center" | "justify";
    widthButton?: string | undefined;
    maxH?: string;
    maxW?: string;
};

export default MultiSelectMenu;
