import { api } from '../api/config';
import { useState, useEffect } from 'react';

function TestConnection() {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const testConnection = async () => {
            try {
                const response = await api.get('/api/test');
                setMessage(response.message);
            } catch (err) {
                setError('Failed to connect to backend');
            }
        };

        testConnection();
    }, []);

    return (
        <div>
            {message && <p>Message from backend: {message}</p>}
            {error && <p>Error: {error}</p>}
        </div>
    );
}

export default TestConnection; 