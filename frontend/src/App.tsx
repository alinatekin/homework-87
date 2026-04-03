import {Container, createTheme, CssBaseline, ThemeProvider, Typography} from "@mui/material";
import AppToolbar from "./components/UI/AppToolbar/AppToolbar.tsx";
import { Route, Routes } from 'react-router-dom';
import Register from './features/users/Register';
import Login from './features/users/Login';
import NewPost from "./features/posts/NewPost.tsx";
import Posts from "./features/posts/Posts.tsx";

const App = () => {

  const theme = createTheme({
    palette: {
      background: {
        default: '#f5f5f5',
      }
    }
  });

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <AppToolbar />

        <Container>
          <Routes>
            <Route path="/" element={<Typography variant="h4">Here will be posts!</Typography>} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/new-post" element={<NewPost />} />
            <Route path="/" element={<Posts />} />
            <Route path="*" element={<Typography variant="h4">Not Found!</Typography>} />
          </Routes>
        </Container>

      </ThemeProvider>
    </>
  )
};

export default App
