import { AddArticleForm } from "@/features/addArticleForm"
import Box from "@mui/material/Box"

export const AddArticlePage = () => {
    return (
        <Box sx={{display: 'flex', 
            justifyContent: 'center',
            alignItems: 'center',
            height: '90vh'
            }}>
            <AddArticleForm/>
        </Box>

    )
}