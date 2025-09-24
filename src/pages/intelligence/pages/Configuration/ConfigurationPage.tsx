import { Grid, GridItem } from "@chakra-ui/react";
import useBreadcrumbTitle from "@/hooks/useBreadcrumbTitle"
import { iconsMenu } from "../../../../helpers/menuHelper";
import { useState } from "react";
import useDevice from "@/hooks/useDevice";
import FilterReportsPage from "../../components/Commons/FilterReports/FilterReportsPage";
import { CardsReports } from "../../components/Commons/FilterReports/CardsReports";

export const ConfigurationPage = () => {
    useBreadcrumbTitle('Configuración');
    const [filterInput, setFilterInput] = useState('')
    const { isMobile } = useDevice();
  
    const modulesJSON = localStorage.getItem("modules");
  
    let arrayRecuperado = [];
    let orderedModules = [];
    if (modulesJSON) {
      arrayRecuperado = JSON.parse(modulesJSON);
      orderedModules = arrayRecuperado.sort((a: any, b: any) => a.order - b.order);
    }
  
    const cardBankEntities = orderedModules
      .map((orderedModules: any) => {
        if (orderedModules.parent === 10) {
          const matchingAdminModule = iconsMenu().find(
            (adminModule) => adminModule.moduleId === orderedModules.moduleId
          );
  
          if (matchingAdminModule) {
            return {
              ...orderedModules,
              iconPrimary: matchingAdminModule.icon,
              link: matchingAdminModule.path,
              title: orderedModules.description,
              description: matchingAdminModule.description
            };
          }
          return orderedModules;
        }
      })
      .filter(Boolean);
    return (
        <Grid
        className="animate__animated animate__fadeIn animate__normal"
        m={isMobile ? 2 : 6}
      >
        {/* Filters */}
        <GridItem display={'flex'} mb={'40px'} mt={'10px'} className="reports-border animate__animated animate__zoomIn animate__normal" >
          <FilterReportsPage setFilterInput={setFilterInput} />
        </GridItem>
        {/* Main Section */}
        <GridItem>
          <CardsReports filterInput={filterInput} reportCards={cardBankEntities} />
        </GridItem>
      </Grid>
    )
}