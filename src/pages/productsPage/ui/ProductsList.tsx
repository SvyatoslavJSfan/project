import { useSelector } from 'react-redux';
import { ArticleTableItem } from '../../../entities/article/ui/articleTableItem/articleTableItem';
import { getProductsPageError, getProductsPageIsLoading, getProductsPageList } from '../model/selectors/productsPageSelectors';
import { Loader } from '@/shared/ui/Loader/Loader';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';


export const ProductsList = () => {

    const articles = useSelector(getProductsPageList)
    const isLoading = useSelector(getProductsPageIsLoading)
    const error = useSelector(getProductsPageError)

    if(isLoading) {
      return (

      <TableRow sx={{height: '200px'}}>
         <TableCell colSpan={14} align="center">
            <Loader/>
         </TableCell>
      </TableRow>
      )
    }

    if(error) {
      return (

      <TableRow sx={{height: '200px'}}>
         <TableCell colSpan={14} align="center">
            <Typography>
                Что-то пошло не так...&nbsp;<SentimentDissatisfiedIcon/><br/>
                Повторите попытку позже.
            </Typography>
         </TableCell>
      </TableRow>
      )
    }

  return (
            <TableBody>
              {!isLoading && articles && articles.map((article) => {

                return (
                    <ArticleTableItem 
                    key={article.sku}
                    article={article}/>
                );
              })}
            </TableBody>

  );
}