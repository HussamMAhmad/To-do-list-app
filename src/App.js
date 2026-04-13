import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import BoxTasks from "./BoxTasks";
import { TostProvider } from "./context/Tost";
import Taskprovider from "./context/coninput";

const theme = createTheme({
  palette: {
    primary: {
      light: "#b2dfdb",
      main: "#00796b",
      dark: "#004d40",
      contrastText: "#fff",
    },
    secondary: {
      light: "#90caf9",
      main: "#2196f3",
      dark: "#0d47a1",
      contrastText: "#000",
    },
  },
  typography: {
    fontFamily: ["Pfont"],
  },
});

export default function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <Taskprovider>
          <TostProvider>
            <BoxTasks />
          </TostProvider>
        </Taskprovider>
      </ThemeProvider>
    </>
  );
}
