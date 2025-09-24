import { ChevronDownIcon } from "@chakra-ui/icons";
import {
    Button,
    Menu,
    MenuButton,
    MenuItem,
    MenuList,
    Checkbox,
    Box,
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverBody
} from "@chakra-ui/react";
import { useState } from "react";
import { FormikProps } from "formik";

interface Option {
  label: string;
  value: string;
  children?: Option[];
}

interface CascadingMenuProps {
  options: Option[];
  placeholder: string;
  formik: FormikProps<any>;
}

const CascadingMenu = ({ options, placeholder, formik }: CascadingMenuProps) => {
  const [selectedItem, setSelectedItem] = useState<string>("");

  const handleSelect = (item: string) => {
    setSelectedItem(item);
    // Aquí puedes actualizar el valor en formik si es necesario
    formik.setFieldValue('transactionType', item);
  };

  const getSelectedLabel = () => {
    if (!selectedItem) return placeholder;
    
    // Buscar en las opciones principales
    const mainOption = options.find(opt => opt.value === selectedItem);
    if (mainOption) return mainOption.label;
    
    // Buscar en las opciones anidadas
    for (const opt of options) {
      if (opt.children) {
        const childOption = opt.children.find(child => child.value === selectedItem);
        if (childOption) return childOption.label;
      }
    }
    
    return placeholder;
  };

  const renderMenuItem = (option: Option) => {
    if (option.children && option.children.length > 0) {
      return (
        <Popover 
          key={option.value} 
          placement="right-start" 
          trigger="hover"
          openDelay={100}
          closeDelay={300}
          gutter={0}
        >
          <PopoverTrigger>
            <MenuItem _hover={{ bg: 'gray.100' }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                {option.label}
                <ChevronDownIcon />
              </Box>
            </MenuItem>
          </PopoverTrigger>
          <PopoverContent 
            width="auto"
            minWidth="200px"
            _focus={{ outline: 'none' }}
            boxShadow="lg"
          >
            <PopoverBody p={0}>
              {option.children.map(child => (
                <MenuItem 
                  key={child.value} 
                  onClick={() => handleSelect(child.value)}
                  _hover={{ bg: 'gray.100' }}
                >
                  <Checkbox isChecked={selectedItem === child.value}>
                    {child.label}
                  </Checkbox>
                </MenuItem>
              ))}
            </PopoverBody>
          </PopoverContent>
        </Popover>
      );
    }

    return (
      <MenuItem 
        key={option.value} 
        onClick={() => handleSelect(option.value)}
        _hover={{ bg: 'gray.100' }}
      >
        <Checkbox isChecked={selectedItem === option.value}>
          {option.label}
        </Checkbox>
      </MenuItem>
    );
  };

  return (
    <Menu isLazy closeOnSelect={false}>
      <MenuButton 
        as={Button} 
        rightIcon={<ChevronDownIcon />}
        width="100%"
        justifyContent="space-between"
      >
        {getSelectedLabel()}
      </MenuButton>
      <MenuList>
        {options.map(option => renderMenuItem(option))}
      </MenuList>
    </Menu>
  );
};

export default CascadingMenu;
  