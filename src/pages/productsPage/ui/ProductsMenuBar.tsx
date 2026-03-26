import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { useProductsFilters } from "../lib/hooks/useProductsFilters"
import IconButton from "@mui/material/IconButton"
import Icon from "@mui/material/Icon"
import RefreshIcon from '@/shared/assets/icons/Refresh.svg'
import FilterListIcon from '@mui/icons-material/FilterList';
import { useNavigate } from "react-router-dom"
import { RoutePath } from "@/app/router/config/routerConfig"
import { memo, useCallback } from "react";
import AddIcon from '@/shared/assets/icons/Frame71.svg'

export const ProductsMenuBar = memo(() => {

        const {
            order,
            refreshProductsList,
            sortByName
        } = useProductsFilters()

          const navigate = useNavigate()

        const addArticle = useCallback(() => {
          navigate(RoutePath.add_article)
        }, [navigate])

    return (
        <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <Typography>
                Все позиции
            </Typography>
            <Box sx={{display: 'flex', justifyContent: 'center'}}>
                <Box
                    sx={{display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    cursor: 'pointer'
                    }}
                    onClick={refreshProductsList}>
                        <IconButton>
                            <Icon>
                                <img src={RefreshIcon} height={25} width={25}/>
                            </Icon>
                        </IconButton>
  
                </Box>
                <Box>    
                    <IconButton onClick={sortByName}>
                        <FilterListIcon
                            sx={{
                            transform: order === 'asc' ? 'rotate(0deg)' : 'rotate(180deg)',
                            transition: 'transform 0.2s ease',
                            }}/>
                    </IconButton>
                </Box>

                    <IconButton
                        onClick={addArticle}
                        sx={{
                        padding: '0 10px',
                        width: 'auto',
                        height: 'auto',
                        backgroundColor: 'blue',
                        borderRadius: 1,
                        '&:hover': {
                        backgroundColor: 'darkblue'},
                        }}>
                            <img src={AddIcon} alt="add"/>
                    </IconButton>
            </Box>

        </Box>
    )
})