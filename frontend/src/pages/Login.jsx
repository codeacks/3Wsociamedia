import React, { useState, useContext } from 'react';
import { Container, TextField, Button, Typography, Box, Paper, Link } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { loginUser } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await loginUser({ email, password });
            login(data.user, data.token);
            toast.success('Welcome back!');
            navigate('/');
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Login failed';
            const detailMsg = err.response?.data?.detail || '';
            toast.error(`${errorMsg} ${detailMsg}`);
            console.error(err);
        }
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 12, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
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
                    Welcome Back
                </Typography>
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, width: '100%', border: '1px solid rgba(0,0,0,0.05)' }}>
                    <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
                        Please enter your details to sign in
                    </Typography>
                    <Box component="form" onSubmit={handleSubmit} noValidate>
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
                            Sign In
                        </Button>
                        <Typography align="center" variant="body2" sx={{ mt: 2 }}>
                            New here?{' '}
                            <Link component={RouterLink} to="/signup" underline="none" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                Create an account
                            </Link>
                        </Typography>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default Login;
