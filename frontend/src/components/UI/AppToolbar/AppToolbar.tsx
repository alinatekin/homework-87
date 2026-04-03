import { AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import { Link as NavLink } from 'react-router-dom';
import { useAppSelector } from '../../../app/hooks';
import AnonymousMenu from './AnonymousMenu';
import UserMenu from './UserMenu';

const AppToolbar = () => {
    const user = useAppSelector(state => state.users.user);

    return (
        <AppBar position="sticky" sx={{ mb: 4 }}>
            <Container>
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Typography
                        variant="h6"
                        component={NavLink}
                        to="/"
                        sx={{ color: 'inherit', textDecoration: 'none' }}
                    >
                       Talkit
                    </Typography>

                    <Box>
                        {user ? <UserMenu user={user} /> : <AnonymousMenu />}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default AppToolbar;