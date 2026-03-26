import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import type { Article } from '../../../../features/articlesList/model/types/articleTypes';
import Icon from '@mui/material/Icon';
import PlusIcon from '@/shared/assets/icons/Frame 1963.svg'
import ThreeDotsIcon from '@/shared/assets/icons/DotsThreeCircle.svg'
import IconButton from '@mui/material/IconButton';

interface ArticleTableItemProps {
  article: Article,
  onClick?: () => void
}


export function ArticleTableItem(props: ArticleTableItemProps) {

  const {article } = props


  return (
                
                  <TableRow
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={article.id}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                      />
                    </TableCell>
                    <TableCell
                      component="th"
                      scope="row"
                      padding="none"
                    >
                      {article.title}
                    </TableCell>
                    <TableCell align="right">{article.brand}</TableCell>
                    <TableCell align="right">{article.sku}</TableCell>
                    {
                      article.rating && article.rating < 3.5 ?
                      <TableCell align="right" sx={{color: 'red'}}>{article.rating}</TableCell>
                      :
                      <TableCell align="right">{article.rating}</TableCell>
                    }
                    <TableCell align="right">{article.price}</TableCell>
                    <TableCell align="right">
                      <IconButton>
                      <Icon sx={{width: '30px'}}>
                        <img src={PlusIcon} height={25} width={30}/>
                    </Icon>
                      </IconButton>
                      <IconButton>
                    <Icon>
                        <img src={ThreeDotsIcon} height={25} width={25}/>
                    </Icon>
                      </IconButton>
                    </TableCell>
                  </TableRow>
                
  );
}