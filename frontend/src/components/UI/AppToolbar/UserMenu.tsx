import { Button, Typography, Box } from '@mui/material';
import {type User} from '../../../features/users/usersSlice';
import { useAppDispatch } from '../../../app/hooks';
import { logout } from '../../../features/users/usersThunks';
import {NavLink} from "react-router-dom";

interface Props {
    user: User;
}

const UserMenu = ({ user }: Props) => {
    const dispatch = useAppDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <Box display="flex" alignItems="center" gap={2}>
            <Typography>Hello, {user.username}!</Typography>
            <Button component={NavLink} to="/new-post" color="inherit">
                Add new post
            </Button>
            <Button color="inherit" onClick={handleLogout}>
                Logout
            </Button>
        </Box>
    );
};

export default UserMenu;