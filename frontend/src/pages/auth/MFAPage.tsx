import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { verifyMFA } from '@/services/authService';

const MFAPage: React.FC = () => {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            setError('Session expired. Please login again.');
            return;
        }
        setError('');
        try {
            const data = await verifyMFA(email, code);
            localStorage.setItem('token', data.access_token);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Verification failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-primary">MFA Verification</h2>
                <p className="text-gray-600 mb-6 text-center">
                    Enter the 6-digit code from your authenticator app.
                </p>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <input
                            type="text"
                            className="w-full p-3 border border-gray-300 rounded text-center text-2xl tracking-widest focus:border-primary outline-none"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            placeholder="000000"
                            maxLength={6}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-primary text-white py-2 rounded hover:bg-blue-800 transition duration-200"
                    >
                        Verify
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MFAPage;
