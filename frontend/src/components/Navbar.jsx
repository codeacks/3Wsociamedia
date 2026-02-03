import React, { useContext, useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, TextField, InputAdornment, Avatar } from '@mui/material';
import { Search } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [search, setSearch] = useState('');

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            navigate(`/?search=${search}`);
        }
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                bgcolor: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
                zIndex: (theme) => theme.zIndex.drawer + 1
            }}
        >
            <Container maxWidth="md">
                <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: 70 }}>
                    <Typography
                        variant="h5"
                        component={Link}
                        to="/"
                        sx={{
                            textDecoration: 'none',
                            fontSize: '1.5rem',
                            display: { xs: 'none', md: 'flex' },
                            alignItems: 'center',
                            background: 'linear-gradient(45deg, #0061FF 30%, #60EFFF 90%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mr: 2
                        }}
                    >
                        SocialFeed
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', px: 2 }}>
                        <TextField
                            placeholder="Search promotions, users, posts..."
                            size="small"
                            fullWidth
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyPress={handleSearch}
                            sx={{
                                maxWidth: 400,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 10,
                                    bgcolor: '#f0f2f5',
                                    '& fieldset': { border: 'none' },
                                }
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search color="action" />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        {user ? (
                            <>
                                <Box
                                    onClick={() => navigate(`/profile/${user.username}`)}
                                    sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer', '&:hover': { opacity: 0.8 } }}
                                >
                                    <Avatar
                                        sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.8rem' }}
                                    >
                                        {user.username[0].toUpperCase()}
                                    </Avatar>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            display: { xs: 'none', sm: 'block' },
                                            color: 'text.primary',
                                            fontWeight: 700
                                        }}
                                    >
                                        @{user.username}
                                    </Typography>
                                </Box>
                                <Button
                                    variant="outlined"
                                    size="small"
                                    onClick={handleLogout}
                                    sx={{ borderRadius: 10, ml: 1 }}
                                >
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    component={Link}
                                    to="/login"
                                    variant="text"
                                    color="inherit"
                                >
                                    Login
                                </Button>
                                <Button
                                    component={Link}
                                    to="/signup"
                                    variant="contained"
                                    disableElevation
                                >
                                    Get Started
                                </Button>
                            </>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Navbar;
