import Checkbox from "@mui/material/Checkbox";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import type { SortFields } from "../model/types/articlesPageTypes";
import { memo } from "react";

export interface Data {
  id: number;
  name: string;
  vendor: string;
  article: string;
  rating: number;
  price: number;
  menu: string
}


type Order = 'asc' | 'desc';


interface HeadCell {
  disablePadding: boolean;
  id: keyof Data;
  label: string;
  numeric: boolean;
}

const headCells: readonly HeadCell[] = [
  {
    id: 'name',
    numeric: false,
    disablePadding: true,
    label: 'Наименование',
  },
  {
    id: 'vendor',
    numeric: true,
    disablePadding: false,
    label: 'Вендор',
  },
  {
    id: 'article',
    numeric: true,
    disablePadding: false,
    label: 'Артикул',
  },
  {
    id: 'rating',
    numeric: true,
    disablePadding: false,
    label: 'Оценка',
  },
  {
    id: 'price',
    numeric: true,
    disablePadding: false,
    label: 'Цена, Р',
  },
  {
    id: 'menu',
    numeric: false,
    disablePadding: false,
    label: '',
  },
];

interface ProductsTableHeadProps {
  numSelected?: number;
  order?: Order;
  orderBy?: keyof Data;
  onRequestSort?: (event: React.MouseEvent<unknown>, property: SortFields) => void;
}


export const ProductsTableHead = memo((props: ProductsTableHeadProps) => {
  const { order, orderBy, onRequestSort} = props;

    const createSortHandler =
      (property: SortFields) => (event: React.MouseEvent<unknown>) => {
        if(onRequestSort) {
            onRequestSort(event, property);
        }

      };


  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
          />
        </TableCell>
        {  
            headCells.map((headCell) => (
                
                headCell.id !== 'id' && headCell.id !== 'article' && headCell.id !== 'menu' ?

                    <TableCell
                            key={headCell.id}
                            align={headCell.numeric ? 'right' : 'left'}
                            padding={headCell.disablePadding ? 'none' : 'normal'}>
                            <TableSortLabel
                            active={orderBy === headCell.id}
                            direction={orderBy === headCell.id ? order : 'asc'}
                            onClick={createSortHandler(headCell.id)}>
                            </TableSortLabel>
                            {headCell.label}
                    </TableCell>
                            :
                    <TableCell
                            key={headCell.id}
                            align={headCell.numeric ? 'right' : 'left'}
                            padding={headCell.disablePadding ? 'none' : 'normal'}>
                            {headCell.label}
                    </TableCell>
            ))
          }
      </TableRow>
    </TableHead>
  );
})