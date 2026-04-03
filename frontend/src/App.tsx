import {Container, createTheme, CssBaseline, ThemeProvider, Typography} from "@mui/material";
import AppToolbar from "./components/UI/AppToolbar/AppToolbar.tsx";

const App = () => {

  const theme = createTheme({
    palette: {
      background: {
        default: '#f5f5f5', // Легкий серый фон как на Reddit
      }
    }
  });

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <AppToolbar />

        <Container>
          <Typography variant="h4">Hello!</Typography>
        </Container>

      </ThemeProvider>
    </>
  )
};

export default App
