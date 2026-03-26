import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

interface AppPaginationProps {
  count: number,
  onChange?: (event: unknown, newPage: number) => void 
}

export default function AppPagination({ count = 5, onChange }: AppPaginationProps) {
  return (
    <Stack spacing={2}>
      <Pagination 
      onChange={onChange}
      count={count} variant="outlined" shape="rounded" />
    </Stack>
  );
}