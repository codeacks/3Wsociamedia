import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Paper, Link } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { signupUser } from '../services/api';
import { toast } from 'react-hot-toast';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signupUser({ username, email, password });
            toast.success('Signup successful! Please login.');
            navigate('/login');
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Signup failed';
            const detailMsg = err.response?.data?.detail || '';
            toast.error(`${errorMsg} ${detailMsg}`);
            console.error(err);
        }
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography
                    variant="h4"
                    gutterBottom
                    sx={{
                        fontWeight: 900,
                        background: 'linear-gradient(45deg, #0061FF 30%, #60EFFF 90%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 4
                    }}
                >
                    Join SocialFeed
                </Typography>
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, width: '100%', border: '1px solid rgba(0,0,0,0.05)' }}>
                    <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
                        Create your account to start sharing
                    </Typography>
                    <Box component="form" onSubmit={handleSubmit} noValidate>
                        <TextField
                            fullWidth
                            label="Username"
                            margin="normal"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                        />
                        <TextField
                            fullWidth
                            label="Email Address"
                            margin="normal"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                        />
                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            margin="normal"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disableElevation
                            sx={{ mt: 4, mb: 2, py: 1.5, borderRadius: 10, fontWeight: 700, fontSize: '1rem' }}
                        >
                            Create Account
                        </Button>
                        <Typography align="center" variant="body2" sx={{ mt: 2 }}>
                            Already a member?{' '}
                            <Link component={RouterLink} to="/login" underline="none" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                Sign in
                            </Link>
                        </Typography>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default Signup;
