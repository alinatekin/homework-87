import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchPosts } from './postsThunks';
import { CircularProgress, Container, Typography, Box } from '@mui/material';
import PostItem from './PostItem';

const Posts = () => {
    const dispatch = useAppDispatch();
    const posts = useAppSelector(state => state.posts.items);
    const loading = useAppSelector(state => state.posts.fetchLoading);

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);

    return (
        <Container maxWidth="md">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4">Latest Posts</Typography>
            </Box>

            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress />
                </Box>
            )}

            {!loading && posts.length > 0 && (
                posts.map(post => (
                    <PostItem
                        key={post._id}
                        id={post._id}
                        title={post.title}
                        datetime={post.datetime}
                        author={post.user.username}
                        image={post.image}
                        commentsCount={post.commentsCount}
                    />
                ))
            )}

            {!loading && posts.length === 0 && (
                <Typography variant="h6" textAlign="center" color="text.secondary" mt={4}>
                    No posts yet. Be the first to create one!
                </Typography>
            )}
        </Container>
    );
};

export default Posts;