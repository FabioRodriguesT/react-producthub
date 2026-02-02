import { createFileRoute, redirect } from '@tanstack/react-router'
import { useAuthStore } from '../app/store/useAuthStore'

export const Route = createFileRoute('/')({
    beforeLoad: () => {
        const { isAuthenticated } = useAuthStore.getState()

        if(!isAuthenticated) {
            throw redirect({                
                to: '/login',
            })
        }
    },

    component: () => (
        <h1 className="text-2xl font-bold">
            Dashboard (rota protegida)
        </h1>
    ),
})