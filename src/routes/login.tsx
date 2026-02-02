import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '../app/store/useAuthStore'

export const Route = createFileRoute('/login')({
    component: Login,
})

function Login() {
    const login = useAuthStore((s) => s.login)
    const navigate = useNavigate()

    function handleLogin() {
        login()
        navigate({ to: '/'})
    }

    return (
        <div>
            <h1>Login</h1>
            <button onClick={handleLogin}>Entrar</button>
        </div>
    )
}