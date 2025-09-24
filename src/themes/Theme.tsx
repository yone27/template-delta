import { extendTheme } from "@chakra-ui/react";
import { switchTheme } from "./SwitchTheme";
import { mode } from "@chakra-ui/theme-tools";

const theme = extendTheme({
  colors: {
    brandScheme: {
      100: "#E9E3FF",
      200: "#7551FF",
      300: "#7551FF",
      400: "#7551FF",
      500: "#422AFB",
      600: "#3311DB",
      700: "#02044A",
      800: "#190793",
      900: "#02044A",
    },
    sudebanColor: {
      500: "#00568E",
    },
    checkBoxFill: {
      500: '#3182CE'
    },
    gray: {
      50: "#f7fafc",
      // ...
      900: "#171923",
    },
    brand: {
      50: "#f7fafc",

      500: "#718096",

      900: "#171923",
    },
    yellow: {
      100: "#FEFCBF",
      500: "#D69E2E",
      900: "#5F370E",
    },
    // ...
  },
  components: {
    DatePicker: {
      baseStyle: {
        background: "blue.500",
      },
    },
    Button: {
      variants: {
        buttonP: {
          bg: "#00568E",
          fontFamily: "Inter",
          marginRight: 3,
          color: "#FFFFFF",
          borderRadius: "8px",
        },
        "multiMonth-a": {
            borderRadius: '6px',
            color: '#00568E',
            fontFamily: 'Roboto',
            fontSize: '16px',
            border: '1px #3182CE solid',
            fontWeight: '700',
            background: 'transparent'
        },
        "multiMonth-b": {
            borderRadius: '6px',
            color: '#00568E',
            fontFamily: 'Roboto',
            fontSize: '12px',
            border: '1px #3182CE solid',
            background: 'transparent',
            height: '24px',
            fontWeight: 'normal',
            minWidth: '150px'
        },

        "login-button": {
          width: "209px",
          height: "48px",
          paddingLeft: "24px",
          paddingRight: "24px",
          borderRadius: "8px",
          backgroundColor: "#00568E",
          color: "white",
          fontSize: "20px",
          fontFamily: "Roboto",
          fontWeight: 400,
          lineHeight: "25px",
        },

        buttonMenu: {
          color: "white",
          fontSize: 25,
          fontFamily: "Roboto",
          fontWeight: "700",
          mb: "24px",
        },

        logout: {
          color: "white",
          fontSize: 20,
          fontFamily: "Roboto",
          fontWeight: "400",
          border: "2px solid #4299E1",
          width: '80%'
        },
        action: {
          width: ["180px", "209px"],
          height: ["40px", "48px"],
          paddingLeft: "24px",
          paddingRight: "24px",
          borderRadius: "8px",
          backgroundColor: "#00568E",
          color: "white",
          fontSize: "20px",
          fontFamily: "Roboto",
          fontWeight: 400,
          lineHeight: "25px",
        },
        download: {
          width: ["180px", "209px"],
          height: ["40px", "48px"],
          paddingLeft: "24px",
          paddingRight: "24px",
          borderRadius: "8px",
          color: "#00568E",
          fontSize: "20px",
          fontFamily: "Roboto",
          fontWeight: 400,
          lineHeight: "25px",
          border: '1px #00568E solid'
        },
      },
    },
    Table: {
      variants: {
        table: {
          th: {
            _odd: {
              background: "#00578E",
            },
            _even: {
              background: "#126AA3",
            },
            //marginRight: "50px",
            margin: '64px',
            color: "#FFFFFF",
            fontSize: "15px",
            fontFamily: "Roboto",
            textTransform: 'capitalize'
          },
          tr: {
            _odd: {
              background: "#FFFFFF",
            },
            _even: {
              background: "#E5E5E5",
            },
          },
          td: {
            //padding: 7,
            textAlign: "center",
            borderRight: "1px solid #A0AEC0",
            _last: {
              borderRight: "none",
            },
          },
        },
      },
    },
    Text: {
      variants: {
        subTitleCreate: {
          color: "#7A7A7A",
          fontSize: 16,
          fontFamily: "Roboto",
          fontWeight: "400",
          marginBottom: "2px",
        },
        textCreate: {
          color: "#A0AEC0",
          fontSize: '16px',
          fontFamily: "Roboto",
          fontWeight: "400",
          lineHeight: '24px',
          wordWrap: "break-word",
        },
        modalText: {
          color: "#333333",
          fontSize: 16,
          fontFamily: "Roboto",
          fontWeight: "bold",
          // marginBottom:"24px"
        },
        grayTextMedium: {
          fontFamily: 'Roboto',
          fontSize: '12px',
          fontWeight: 700,
          lineHeight: '18px',
          letterSpacing: '0em',
          textAlign: 'left',
          color: '#7A7A7A'
        },
        grayTextSubtitleCard: {
          color: "#4A5568",
          fontSize: "16",
          fontFamily: "Roboto",
          fontWeight: "700"
        },
        textBoldBig: {
          /* TextoBoldGrande */
          color: 'var(--gray-400, #A0AEC0)',
          fontFamily: 'Roboto',
          fontSize: '16px',
          fontStyle: 'normal',
          fontWeight: '700',
          lineHeight: '24px',
        },
        textBig: {
          /* Texto/grande */
          color: 'var(--Gris-Textos, #333)',
          fontFamily: 'Roboto',
          fontSize: '16px',
          fontStyle: 'normal',
          fontWeight: '400',
          lineHeight: '24px',
        },
        titleH3: {
          color: 'var(--gray-600, #4A5568)',
          /* Titulos/H3 */
          fontFamily: 'Roboto',
          fontSize: '16px',
          fontStyle: 'normal',
          fontWeight: '400',
          lineHeight: '25px',
        },
        titleH1: {
          color: 'var(--Gris-Titulos, #54595F)',
          /* Titulos/H1 */
          fontFamily: 'Roboto',
          fontSize: '31px',
          fontStyle: 'normal',
          fontWeight: '400',
          textAlign: 'center'
        },
        textMedium: {
          color: 'var(--Colores-Azul-Sudeban, #00568E)',
          /* Texto/mediano */
          fontFamily: 'Roboto',
          fontSize: '12px',
          fontStyle: 'normal',
          fontWeight: '400',
          lineHeight: '18px',
        },
        textSmall: {
          color: 'var(--Gris-Titulos, #54595F)',
          /* Texto/Pequeno */
          fontFamily: 'Roboto',
          fontSize: '10px',
          fontStyle: 'normal',
          fontWeight: 400,
          lineHeight: '15px', /* 150% */
        },
        actionTextBtn: {
          fontFamily: 'Roboto',
          fontSize: '12px',
          fontStyle: 'normal',
          fontWeight: 400,
          lineHeight: '18px',
          color: '#7A7A7A',
          marginLeft: '4px',
          marginTop: "1px"
        },
        titleBoldH1: {
          color: 'var(--Blanco, #FFF)',
          /* TitulosBold/H1 */
          fontFamily: 'Roboto',
          fontSize: '31px',
          fontStyle: 'normal',
          fontWeight: 700,
          lineHeight: '35px', /* 112.903% */
        },
        titleBoldH2: {
          color: 'var(--gray-600, #4A5568)',
          /* TitulosBold/H2 */
          fontFamily: 'Roboto',
          fontSize: '25px',
          fontStyle: 'normal',
          fontWeight: 700,
          lineHeight: '30px', /* 120% */
        },
        titleBoldH3: {
          color: '#00568E',
          /* TitulosBold/H3 */
          fontFamily: 'Roboto',
          fontSize: '20px',
          fontStyle: 'normal',
          fontWeight: 700,
          lineHeight: '25px', /* 125% */
        },
        textBoldMedium : {
          color: 'var(--gray-600, #4A5568)',
          /* TextoBold/Mediano */
          fontFamily: 'Roboto',
          fontSize: '12px',
          fontStyle: 'normal',
          fontWeight: 700,
          lineHeight: '18px', /* 150% */
        },
        textIntermediate : {
          color: '#7A7A7A',
          /* Texto/Intermedio */
          fontFamily: 'Roboto',
          fontSize: '14px',
          fontStyle: 'normal',
          fontWeight: 400,
          lineHeight: '24px', /* 171.429% */
        },
        textBoldSmall: {
          color: '#00568E',
          /* TextoBold/Pequeno */
          fontFamily: 'Roboto',
          fontSize: '10px',
          fontStyle: 'normal',
          fontWeight: 700,
          lineHeight: '15px', /* 150% */
        }
      },
    },

    FormLabel: {
      variants: {
        subTitleCreate: {
          color: "#7A7A7A",
          fontSize: 16,
          fontFamily: "Roboto",
          fontWeight: "400",
          marginBottom: "2px",
        },
        textCreate: {
          color: "#A0AEC0",
          fontSize: 16,
          fontFamily: "Roboto",
          fontWeight: "400",
          lineHeight: 24,
          wordWrap: "break-word",
        },
      },
    },

    Input: {
      variants: {
        readonly: {
          field: {
            background: "#E2E8F0",
            borderRadius: 8,
            border: "1px #A0AEC0 solid",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            display: "inline-flex",
          },
        },
        classic: {
          field: {
            background: "#F7FAFC",
            borderRadius: 8,
            border: "1px #CBD5E0 solid",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            display: "inline-flex",
          },
        },
      },
    },
    Progress: {
      baseStyle: {
        field: {
          fontWeight: 400,
          w: "16px",
          h: "16px",
          borderRadius: "20px",
          _checked: { transform: "translate(20px, 0px)" },
        },
        track: {
          w: "40px",
          h: "20px",
          borderRadius: "20px",
          _focus: {
            boxShadow: "none",
          },
        },
      },

      variants: {
        table: (props: any) => ({
          field: {
            bg: "brand.500",
            borderRadius: "16px",
            fontSize: "sm",
          },
          track: {
            borderRadius: "20px",
            bg: mode("blue.50", "whiteAlpha.50")(props),
            h: "8px",
            w: "54px",
          },
          thumb: {
            w: "250px",
          },
        }),
      },
    },
    Switch: switchTheme,
  },
});

export default theme;
