import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Paper, Avatar, Typography, Box, Button, Divider, CircularProgress } from '@mui/material';
import { fetchUserProfile, followUser } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import { toast } from 'react-hot-toast';

const Profile = () => {
    const { username } = useParams();
    const { user: currentUser, updateUser } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const getProfile = async () => {
        try {
            const { data } = await fetchUserProfile(username);
            setProfile(data.user);
            setPosts(data.posts);
        } catch (err) {
            toast.error('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProfile();
    }, [username]);

    const handleFollow = async () => {
        if (!currentUser) return toast.error('Please login to follow');
        try {
            const { data } = await followUser(username);
            toast.success(data.message);

            // Sync global user state
            const isFollowing = currentUser.following && currentUser.following.includes(username);
            let newFollowing = [...(currentUser.following || [])];
            if (isFollowing) {
                newFollowing = newFollowing.filter(u => u !== username);
            } else {
                newFollowing.push(username);
            }
            updateUser({ following: newFollowing });

            getProfile(); // Refresh profile stats
        } catch (err) {
            toast.error(err.response?.data?.message || 'Follow failed');
        }
    };

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress />
        </Box>
    );

    if (!profile) return (
        <Container sx={{ mt: 5 }}>
            <Typography variant="h5" align="center">User not found</Typography>
        </Container>
    );

    const isOwnProfile = currentUser && currentUser.username === username;
    const isFollowing = currentUser && profile.followers.includes(currentUser.username);

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
            <Paper sx={{ p: 4, borderRadius: 6, boxShadow: '0 10px 40px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.05)' }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', gap: 4 }}>
                    <Avatar
                        sx={{
                            width: 120,
                            height: 120,
                            fontSize: '3rem',
                            fontWeight: 700,
                            background: 'linear-gradient(45deg, #0061FF 30%, #60EFFF 90%)'
                        }}
                    >
                        {profile.username[0].toUpperCase()}
                    </Avatar>

                    <Box sx={{ flexGrow: 1, textAlign: { xs: 'center', sm: 'left' } }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-start' }, gap: 2, mb: 1 }}>
                            <Typography variant="h4" fontWeight="900">@{profile.username}</Typography>
                            {!isOwnProfile && (
                                <Button
                                    variant={isFollowing ? "outlined" : "contained"}
                                    onClick={handleFollow}
                                    sx={{ borderRadius: 10, textTransform: 'none' }}
                                >
                                    {isFollowing ? 'Unfollow' : 'Follow'}
                                </Button>
                            )}
                        </Box>

                        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                            {profile.email} • Joined {new Date(profile.createdAt).toLocaleDateString()}
                        </Typography>

                        <Box sx={{ display: 'flex', justifyContent: { xs: 'center', sm: 'flex-start' }, gap: 4 }}>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h6" fontWeight="900">{posts.length}</Typography>
                                <Typography variant="caption" color="text.secondary">Posts</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h6" fontWeight="900">{profile.followers.length}</Typography>
                                <Typography variant="caption" color="text.secondary">Followers</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h6" fontWeight="900">{profile.following.length}</Typography>
                                <Typography variant="caption" color="text.secondary">Following</Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Paper>

            <Box sx={{ mt: 6 }}>
                <Typography variant="h5" fontWeight="900" sx={{ mb: 4, textAlign: 'center' }}>
                    {isOwnProfile ? 'Your Posts' : `@${username}'s Feed`}
                </Typography>

                {posts.length === 0 ? (
                    <Typography align="center" color="text.secondary">No posts yet</Typography>
                ) : (
                    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
                        {posts.map(post => (
                            <PostCard
                                key={post._id}
                                post={post}
                                onUpdate={(updatedPost) => {
                                    setPosts(posts.map(p => p._id === updatedPost._id ? updatedPost : p));
                                }}
                            />
                        ))}
                    </Box>
                )}
            </Box>
        </Container>
    );
};

export default Profile;
