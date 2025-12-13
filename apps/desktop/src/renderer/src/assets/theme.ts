// theme.ts
import { RefineThemes } from "@refinedev/mui";
import { createTheme, type TypographyVariantsOptions } from "@mui/material/styles";

const typography: TypographyVariantsOptions = {
  fontFamily: [
    "MyayPhyuFont",
    "system-ui",
    "-apple-system",
    '"Segoe UI"',
    "Roboto",
    '"Helvetica Neue"',
    "Arial",
    '"Noto Sans"',
    '"Liberation Sans"',
    "sans-serif",
  ].join(","),
};

export const theme = createTheme({
  ...RefineThemes.Blue,
  typography: {
    ...typography,
  },
});