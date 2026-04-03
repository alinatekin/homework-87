import { Card, CardContent, CardMedia, Typography, Box, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import dayjs from 'dayjs';
import ForumIcon from '@mui/icons-material/Forum';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import { apiURL } from '../../constants';

interface Props {
    id: string;
    title: string;
    datetime: string;
    author: string;
    image: string | null;
    commentsCount: number;
}

const PostItem = ({ id, title, datetime, author, image, commentsCount }: Props) => {
    const cardImage = image ? `${apiURL}/${image}` : null;

    return (
        <Card sx={{ display: 'flex', mb: 2, alignItems: 'center', p: 1 }}>
            {cardImage ? (
                <CardMedia
                    component="img"
                    sx={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 1 }}
                    image={cardImage}
                    alt={title}
                />
            ) : (
                <Box sx={{ width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'grey.200', borderRadius: 1 }}>
                    <ForumIcon sx={{ fontSize: 50, color: 'grey.500' }} />
                </Box>
            )}

            <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="caption" color="text.secondary">
                    {dayjs(datetime).format('DD.MM.YYYY HH:mm')} by <strong>{author}</strong>
                </Typography>

                <Typography variant="h6" component="div">
                    <Link component={RouterLink} to={`/posts/${id}`} color="inherit" underline="hover">
                        {title}
                    </Link>
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary', mt: 1 }}>
                    <ChatBubbleOutlineIcon fontSize="small" />
                    <Typography variant="body2">
                        {commentsCount} comments
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default PostItem;