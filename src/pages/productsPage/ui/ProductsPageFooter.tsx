import AppPagination from "@/shared/ui/Pagination/AppPagination"
import Box from "@mui/material/Box"
import { memo } from "react"
import { useProductsFilters } from "../lib/hooks/useProductsFilters"

export const ProductsPageFooter = memo(() => {

        const {
            pagesCount,
            onChangePage,
        } = useProductsFilters()

    return (
        <Box sx={{display: 'flex', justifyContent: 'flex-end', mt: 4}}>
        <AppPagination 
        onChange={onChangePage}
        count={pagesCount}/>
        </Box>
    )
})