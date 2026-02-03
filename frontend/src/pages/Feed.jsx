import React, { useEffect, useState, useContext } from 'react';
import { Container, Paper, TextField, Button, Box, Typography, Divider, CircularProgress, IconButton, Chip } from '@mui/material';
import { PhotoCamera, Send, Home, FormatListBulleted, VolumeUp, Close } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { fetchPosts, createPost } from '../services/api';
import PostCard from '../components/PostCard';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const Feed = () => {
    const [posts, setPosts] = useState([]);
    const [filteredPosts, setFilteredPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [text, setText] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [activeFilter, setActiveFilter] = useState('All Post');

    const { user } = useContext(AuthContext);
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('search');

    const getPosts = async () => {
        try {
            const { data } = await fetchPosts();
            setPosts(data);
            setLoading(false);
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to fetch posts';
            const detailMsg = err.response?.data?.detail || '';
            toast.error(`${errorMsg} ${detailMsg}`, { duration: 6000 });
            setLoading(false);
        }
    };

    useEffect(() => {
        getPosts();
    }, []);

    useEffect(() => {
        let result = [...posts];

        // 1. Search Filter
        if (query) {
            result = result.filter(p =>
                p.text.toLowerCase().includes(query.toLowerCase()) ||
                p.username.toLowerCase().includes(query.toLowerCase())
            );
        }

        // 2. Category Sorting
        if (activeFilter === 'Most Liked') {
            result.sort((a, b) => b.likes.length - a.likes.length);
        } else if (activeFilter === 'Most Commented') {
            result.sort((a, b) => b.comments.length - a.comments.length);
        } else if (activeFilter === 'Most Shared') {
            result.sort((a, b) => (b.sharesCount || 0) - (a.sharesCount || 0));
        } else {
            // Default: Newest first
            result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        setFilteredPosts(result);
    }, [posts, query, activeFilter]);

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!text.trim() && !image) return;
        setUploading(true);
        const formData = new FormData();
        formData.append('text', text);
        if (image) formData.append('image', image);

        try {
            await createPost(formData);
            setText('');
            setImage(null);
            setImagePreview(null);
            getPosts();
            toast.success('Post created!');
        } catch (err) {
            toast.error('Failed to create post');
        } finally {
            setUploading(false);
        }
    };

    const handleUpdatePost = (updatedPost) => {
        setPosts(posts.map(p => p._id === updatedPost._id ? updatedPost : p));
    };

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            {/* Create Post Section Inspired by Reference Image */}
            {user && (
                <Paper
                    sx={{
                        p: 0,
                        mb: 4,
                        borderRadius: 4,
                        overflow: 'hidden',
                        border: '1px solid rgba(0,0,0,0.05)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                    }}
                    elevation={0}
                >
                    <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="h6" fontWeight="900" sx={{ fontSize: '1.2rem' }}>
                            Create Post
                        </Typography>
                        <Box sx={{ display: 'flex', bgcolor: '#f0f2f5', borderRadius: 10, p: 0.5 }}>
                            <Button
                                size="small"
                                variant="contained"
                                disableElevation
                                sx={{ borderRadius: 10, fontSize: '0.7rem', px: 2 }}
                            >
                                All Posts
                            </Button>
                            <Button
                                size="small"
                                sx={{ borderRadius: 10, fontSize: '0.7rem', px: 2, color: 'text.secondary' }}
                            >
                                Promotions
                            </Button>
                        </Box>
                    </Box>

                    <Box component="form" onSubmit={handleCreatePost}>
                        <Box sx={{ px: 3, pb: 1 }}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                placeholder="What's on your mind?"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                variant="standard"
                                InputProps={{ disableUnderline: true, style: { fontSize: '1rem', color: '#666' } }}
                            />
                        </Box>

                        {imagePreview && (
                            <Box sx={{ px: 3, pb: 2, position: 'relative' }}>
                                <Box
                                    sx={{
                                        position: 'relative',
                                        width: '100%',
                                        maxHeight: 300,
                                        borderRadius: 2,
                                        overflow: 'hidden',
                                        border: '1px solid #eee'
                                    }}
                                >
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        style={{ width: '100%', height: 'auto', display: 'block' }}
                                    />
                                    <IconButton
                                        onClick={() => { setImage(null); setImagePreview(null); }}
                                        size="small"
                                        sx={{
                                            position: 'absolute',
                                            top: 8,
                                            right: 8,
                                            bgcolor: 'rgba(255,255,255,0.8)',
                                            '&:hover': { bgcolor: 'white' }
                                        }}
                                    >
                                        <Close fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Box>
                        )}

                        <Divider sx={{ mx: 2 }} />

                        <Box sx={{ p: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2 }}>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <IconButton size="small" sx={{ color: '#0061FF' }}><Home /></IconButton>
                                <IconButton component="label" size="small" sx={{ color: '#0061FF' }}>
                                    <PhotoCamera />
                                    <input
                                        type="file"
                                        hidden
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                setImage(file);
                                                setImagePreview(URL.createObjectURL(file));
                                            }
                                        }}
                                    />
                                </IconButton>
                                <IconButton size="small" sx={{ color: '#0061FF' }}><FormatListBulleted /></IconButton>
                                <Button
                                    startIcon={<VolumeUp sx={{ fontSize: '1rem !important' }} />}
                                    size="small"
                                    sx={{
                                        textTransform: 'none',
                                        color: '#0061FF',
                                        fontWeight: 700,
                                        fontSize: '0.8rem'
                                    }}
                                >
                                    Promote
                                </Button>
                            </Box>

                            <Button
                                type="submit"
                                variant="contained"
                                disableElevation
                                disabled={uploading || (!text.trim() && !image)}
                                startIcon={uploading ? null : <Send sx={{ fontSize: '1rem !important' }} />}
                                sx={{
                                    borderRadius: 10,
                                    px: 3,
                                    py: 0.8,
                                    background: 'linear-gradient(45deg, #0061FF 30%, #60EFFF 90%)',
                                    textTransform: 'none',
                                    fontWeight: 700
                                }}
                            >
                                {uploading ? <CircularProgress size={20} color="inherit" /> : 'Post'}
                            </Button>
                        </Box>
                    </Box>
                </Paper>
            )}

            {/* Category Tabs Section */}
            <Box sx={{ mb: 4, display: 'flex', gap: 1, overflowX: 'auto', pb: 1, '&::-webkit-scrollbar': { display: 'none' } }}>
                {['All Post', 'Most Liked', 'Most Commented', 'Most Shared'].map((filter) => (
                    <Chip
                        key={filter}
                        label={filter}
                        onClick={() => setActiveFilter(filter)}
                        variant={activeFilter === filter ? "filled" : "outlined"}
                        sx={{
                            bgcolor: activeFilter === filter ? 'primary.main' : 'transparent',
                            color: activeFilter === filter ? 'white' : 'text.secondary',
                            fontWeight: 700,
                            px: 1,
                            borderColor: activeFilter === filter ? 'primary.main' : 'rgba(0,0,0,0.1)',
                            '&:hover': {
                                bgcolor: activeFilter === filter ? 'primary.dark' : 'rgba(0,0,0,0.05)'
                            }
                        }}
                    />
                ))}
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                    <CircularProgress size={60} thickness={2} sx={{ color: '#0061FF' }} />
                </Box>
            ) : filteredPosts.length === 0 ? (
                <Box sx={{ textAlign: 'center', mt: 10 }}>
                    <Typography color="text.secondary">No posts found.</Typography>
                </Box>
            ) : (
                filteredPosts.map((post) => (
                    <PostCard key={post._id} post={post} onUpdate={handleUpdatePost} />
                ))
            )}
        </Container>
    );
};

export default Feed;
