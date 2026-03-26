
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableContainer from '@mui/material/TableContainer';
import { useEffect } from 'react';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch';
import { useProductsFilters } from '../lib/hooks/useProductsFilters';
import { ProductsTableHead } from './ProductsTableHead';
import { fetchProductsList } from '../model/services/fetchProductsList';
import { SearchBar } from './SearchBar';
import { ProductsMenuBar } from './ProductsMenuBar';
import { ProductsPageFooter } from './ProductsPageFooter';


interface ProductsPageLayoutProps {
    children: any
}

export const ProductsPageLayout = ({ children }: ProductsPageLayoutProps ) => {


    const dispatch = useAppDispatch()
    const {
        sortBy,
        order,
        handleRequestSort,
    } = useProductsFilters()


  useEffect(() => {
            dispatch(fetchProductsList())
        }, [])



  return (
    <Box sx={{ margin: '50px',
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
     }}>
        <SearchBar/>
        <ProductsMenuBar/>
        <TableContainer>
          <Table
            sx={{ minWidth: 750 }}
            aria-labelledby="tableTitle">
            <ProductsTableHead
              order={order}
              orderBy={sortBy}
              onRequestSort={handleRequestSort}
            />
            { children }
          </Table>
        </TableContainer>
        <ProductsPageFooter/>
    </Box>
  );
}