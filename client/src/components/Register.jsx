import API from '../utils/api';
import { useState } from 'react';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const onSubmit = async (e) => {
        e.preventDefault();
        if (password === confirmPassword) {
            try {
                const res = await API.post("/auth/register", {
                    name, email, password
                });
                alert("Registered Successfully");
            } catch (error) {
                alert(error.response?.data?.message || "Registration failed");
            }
        } else if (!password) {
            alert("Password can't be empty");
        } else {
            alert('Password and confirm password does not match');
        }
    }

    return (
        <div className="register-container">
            <h1>Register</h1>
            <form onSubmit={onSubmit}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    placeholder="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <input
                    placeholder="Confirm Password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default RegisterPage;