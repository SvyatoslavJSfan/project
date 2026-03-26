import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import { memo } from "react"
import { useProductsFilters } from "../lib/hooks/useProductsFilters"
import InputAdornment from "@mui/material/InputAdornment"
import Icon from "@mui/material/Icon"
import SearchIcon from '@/shared/assets/icons/search.svg'
import { Typography } from "@mui/material"

export const SearchBar = memo(() => {

    const {
        onChangeSearch,
        search
    } = useProductsFilters()


    return (
        <Box sx={{width: '100%', 
                display: 'flex', 
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                mb: '20px'}}>
            <Typography sx={{width: '30%', fontWeight: '600', color: 'black', textAlign: 'left'}}>
                Товары
            </Typography>
            <TextField id="standard-basic" variant="outlined" 
                onChange={onChangeSearch}
                value={search}
                placeholder="Найти"
                type="search"
                sx={{width: '60%'}}
                    InputProps={{ 
                        startAdornment: ( < InputAdornment position="start"> 
                            <Icon>
                                <img src={SearchIcon} height={25} width={25}/>
                            </Icon> 
                        </ InputAdornment> ), }}
                    />
            <Box sx={{width: '30%'}}/>
        </Box>
    )
})