import { LoginForm } from "@/features/loginForm"
import Box from "@mui/material/Box"


export const LoginPage = () => {
    return (
        <Box sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            pt: 4
        }}>
            <LoginForm/>
        </Box>

    )
}