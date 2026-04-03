import React, { useState } from 'react';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createPost } from './postsThunks';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const NewPost = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const loading = useAppSelector(state => state.posts.createLoading);

    const [state, setState] = useState({
        title: '',
        description: '',
    });

    const [file, setFile] = useState<File | null>(null);

    const inputChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setState(prevState => ({ ...prevState, [name]: value }));
    };

    const fileInputChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { files } = event.target;
        if (files && files[0]) {
            setFile(files[0]);
        }
    };

    const submitFormHandler = async (event: React.FormEvent) => {
        event.preventDefault();

        const formData = new FormData();
        formData.append('title', state.title);

        if (state.description) {
            formData.append('description', state.description);
        }
        if (file) {
            formData.append('image', file);
        }

        try {
            await dispatch(createPost(formData)).unwrap();
            navigate('/');
        } catch (e) {
            console.error('Failed to create post', e);
            alert('Remember: you must provide either a description or an image!');
        }
    };

    return (
        <Container maxWidth="md">
            <Typography variant="h4" sx={{ mb: 4 }}>Add new post</Typography>

            <Box component="form" onSubmit={submitFormHandler} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                    required
                    label="Title"
                    name="title"
                    value={state.title}
                    onChange={inputChangeHandler}
                />

                <TextField
                    label="Description"
                    name="description"
                    value={state.description}
                    onChange={inputChangeHandler}
                    multiline
                    rows={4}
                    helperText="You must provide either a description or upload an image"
                />

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Button
                        component="label"
                        variant="outlined"
                        startIcon={<CloudUploadIcon />}
                    >
                        Upload Image
                        <input
                            type="file"
                            name="image"
                            hidden
                            onChange={fileInputChangeHandler}
                        />
                    </Button>
                    {file && <Typography variant="body2">{file.name}</Typography>}
                </Box>

                <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{ alignSelf: 'flex-start', mt: 2 }}
                >
                    {loading ? 'Creating...' : 'Create Post'}
                </Button>
            </Box>
        </Container>
    );
};

export default NewPost;