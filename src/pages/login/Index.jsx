import { useState } from 'react'
import useAuth from '../../hooks/useAuth'

const Index = () => {
    const { login } = useAuth()
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here

        fetch('http://localhost:3000/api/login', {
            username: username,
            password: password
        }).then(response => response.json())


        login({ username, password }, 'dummy-token') // Replace

    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Username' />
                <input type="password" placeholder='Password' />
                <button type='submit'>Login</button>
            </form>
        </div>


    )
}

export default Index