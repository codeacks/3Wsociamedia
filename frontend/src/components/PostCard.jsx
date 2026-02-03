import React, { useState, useContext } from 'react';
import { Card, CardHeader, CardContent, CardMedia, CardActions, Avatar, Typography, IconButton, TextField, Box, Divider, Button } from '@mui/material';
import { Favorite, FavoriteBorder, Comment, Send, Share } from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';
import { likePost, commentPost, followUser, sharePost } from '../services/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const PostCard = ({ post, onUpdate }) => {
    const { user, updateUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [commentText, setCommentText] = useState('');

    const isLiked = user && post.likes.includes(user.username);
    const isFollowing = user && user.following && user.following.includes(post.username);
    const isOwnPost = user && user.username === post.username;

    const handleLike = async () => {
        if (!user) return toast.error('Please login to like');
        try {
            const { data } = await likePost(post._id);
            onUpdate(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleFollow = async () => {
        if (!user) return toast.error('Please login to follow');
        try {
            const { data } = await followUser(post.username);
            toast.success(data.message);

            // Update global user state
            let newFollowing = [...(user.following || [])];
            if (isFollowing) {
                newFollowing = newFollowing.filter(u => u !== post.username);
            } else {
                newFollowing.push(post.username);
            }
            updateUser({ following: newFollowing });

        } catch (err) {
            toast.error(err.response?.data?.message || 'Follow failed');
        }
    };

    const handleShare = async () => {
        const url = `${window.location.origin}/post/${post._id}`;
        navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard!');
        try {
            const { data } = await sharePost(post._id);
            onUpdate(data);
        } catch (err) {
            console.error('Failed to increment share count');
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        if (!user) return alert('Please login to comment');
        if (!commentText.trim()) return;
        try {
            const { data } = await commentPost(post._id, commentText);
            onUpdate(data);
            setCommentText('');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Card sx={{ mb: 4, borderRadius: 4, border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.02)', overflow: 'hidden' }} elevation={0}>
            <CardHeader
                avatar={
                    <Avatar
                        onClick={() => navigate(`/profile/${post.username}`)}
                        sx={{ bgcolor: '#eee', color: '#333', fontWeight: 700, cursor: 'pointer' }}
                    >
                        {post.username[0].toUpperCase()}
                    </Avatar>
                }
                action={
                    !isOwnPost && (
                        <Button
                            variant={isFollowing ? "outlined" : "contained"}
                            size="small"
                            disableElevation
                            onClick={handleFollow}
                            sx={{
                                borderRadius: 10,
                                textTransform: 'none',
                                fontSize: '0.75rem',
                                px: 2,
                                background: isFollowing ? 'transparent' : 'linear-gradient(45deg, #0061FF 30%, #60EFFF 90%)',
                            }}
                        >
                            {isFollowing ? 'Unfollow' : 'Follow'}
                        </Button>
                    )
                }
                title={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography
                            variant="subtitle1"
                            fontWeight="900"
                            onClick={() => navigate(`/profile/${post.username}`)}
                            sx={{ fontSize: '0.95rem', cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                        >
                            {post.username}
                        </Typography>
                        <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary', fontSize: '0.75rem' }}>
                            @{post.username.toLowerCase()}
                        </Typography>
                    </Box>
                }
                subheader={
                    <Typography variant="caption" color="text.secondary">
                        {new Date(post.createdAt).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} • {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                }
            />

            <CardContent sx={{ pt: 0 }}>
                <Typography variant="body1" sx={{ fontSize: '1rem', lineHeight: 1.6, color: '#333' }}>
                    {post.text}
                </Typography>
            </CardContent>

            {post.imageUrl && (
                <Box sx={{ px: 2, pb: 2 }}>
                    <CardMedia
                        component="img"
                        image={post.imageUrl}
                        alt="Post content"
                        sx={{ borderRadius: 3, width: '100%', maxHeight: 600, objectFit: 'contain' }}
                    />
                </Box>
            )}

            <CardActions sx={{ px: 3, py: 1, display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <IconButton onClick={handleLike} size="small" sx={{ p: 0.5 }}>
                        {isLiked ? <Favorite sx={{ color: '#FE5F55' }} /> : <FavoriteBorder sx={{ fontSize: '1.2rem' }} />}
                    </IconButton>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem', color: '#666' }}>{post.likes.length}</Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <IconButton size="small" sx={{ p: 0.5 }}>
                        <Comment sx={{ fontSize: '1.2rem', color: '#666' }} />
                    </IconButton>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem', color: '#666' }}>{post.comments.length}</Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <IconButton onClick={handleShare} size="small" sx={{ p: 0.5 }}>
                        <Share sx={{ fontSize: '1.2rem', color: '#666' }} />
                    </IconButton>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem', color: '#666' }}>Share</Typography>
                </Box>
            </CardActions>

            <Box sx={{ p: 2, bgcolor: '#fafafa', borderTop: '1px solid #eee' }}>
                {post.comments.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                        {post.comments.map((c, i) => (
                            <Box key={i} sx={{ mb: 1, display: 'flex', gap: 1 }}>
                                <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem' }}>{c.username ? c.username[0].toUpperCase() : '?'}</Avatar>
                                <Box sx={{ bgcolor: '#fff', p: 1, borderRadius: 2, boxShadow: '0 2px 5px rgba(0,0,0,0.02)', flexGrow: 1 }}>
                                    <Typography variant="caption" fontWeight="900" color="primary">@{c.username}</Typography>
                                    <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{c.text}</Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                )}

                {user && (
                    <Box component="form" onSubmit={handleComment} sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Write a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 3,
                                    bgcolor: 'white'
                                }
                            }}
                        />
                        <IconButton type="submit" color="primary" disabled={!commentText.trim()}>
                            <Send sx={{ fontSize: '1.2rem' }} />
                        </IconButton>
                    </Box>
                )}
            </Box>
        </Card>
    );
};

export default PostCard;
