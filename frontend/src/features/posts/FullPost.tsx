import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchOnePost } from './postsThunks';
import { createComment, fetchComments } from '../comments/commentsThunks';
import { Box, Button, CircularProgress, Container, TextField, Typography, Card, CardContent } from '@mui/material';
import dayjs from 'dayjs';
import { apiURL } from '../../constants';

const FullPost = () => {
    const { id } = useParams() as { id: string };
    const dispatch = useAppDispatch();

    const post = useAppSelector(state => state.posts.onePost);
    const postLoading = useAppSelector(state => state.posts.fetchOneLoading);
    const comments = useAppSelector(state => state.comments.items);
    const commentsLoading = useAppSelector(state => state.comments.fetchLoading);
    const user = useAppSelector(state => state.users.user);

    const [commentText, setCommentText] = useState('');

    useEffect(() => {
        dispatch(fetchOnePost(id));
        dispatch(fetchComments(id));
    }, [dispatch, id]);

    const submitCommentHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        await dispatch(createComment({ post: id, text: commentText })).unwrap();
        setCommentText('');
        dispatch(fetchComments(id));
    };

    if (postLoading || !post) {
        return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 5 }} />;
    }

    return (
        <Container maxWidth="md">
            <Card sx={{ mb: 4 }}>
                <CardContent>
                    <Typography variant="caption" color="text.secondary">
                        {dayjs(post.datetime).format('DD.MM.YYYY HH:mm')} by <strong>{post.user.username}</strong>
                    </Typography>
                    <Typography variant="h4" sx={{ mt: 1, mb: 2 }}>{post.title}</Typography>

                    {post.description && (
                        <Typography variant="body1" sx={{ mb: 2 }}>{post.description}</Typography>
                    )}

                    {post.image && (
                        <Box component="img" src={`${apiURL}/${post.image}`} sx={{ maxWidth: '100%', borderRadius: 1 }} />
                    )}
                </CardContent>
            </Card>

            <Typography variant="h6" sx={{ mb: 2 }}>Comments ({comments.length})</Typography>

            {user ? (
                <Box component="form" onSubmit={submitCommentHandler} sx={{ display: 'flex', gap: 2, mb: 4 }}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Write a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        required
                    />
                    <Button type="submit" variant="contained">Send</Button>
                </Box>
            ) : (
                <Typography color="error" sx={{ mb: 4 }}>You must be logged in to leave a comment.</Typography>
            )}

            {commentsLoading ? <CircularProgress /> : (
                comments.map(comment => (
                    <Card key={comment._id} sx={{ mb: 2, bgcolor: 'background.default' }} variant="outlined">
                        <CardContent sx={{ py: 1, '&:last-child': { pb: 1 } }}>
                            <Typography variant="subtitle2" color="primary">{comment.user.username}</Typography>
                            <Typography variant="body2">{comment.text}</Typography>
                        </CardContent>
                    </Card>
                ))
            )}
        </Container>
    );
};

export default FullPost;