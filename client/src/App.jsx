import { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('http://localhost:4000/api/message')
            .then((res) => res.json())
            .then((data) => setMessage(data.message))
            .catch((error) => console.error(error));
    }, []);

    return (
        <>
            <h1>Welcome to Full stack Deploy</h1>
            <h2 className="read-the-docs">Data: {message}</h2>
        </>
    );
}

export default App;
