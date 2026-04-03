import {Container, createTheme, CssBaseline, ThemeProvider, Typography} from "@mui/material";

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

        <header style={{ background: '#1976d2', padding: '15px 0', color: 'white', marginBottom: '20px' }}>
          <Container>
            <Typography variant="h5">Talkit</Typography>
          </Container>
        </header>

        <Container>
          <Typography variant="h4">Hello!</Typography>
        </Container>

      </ThemeProvider>
    </>
  )
};

export default App
