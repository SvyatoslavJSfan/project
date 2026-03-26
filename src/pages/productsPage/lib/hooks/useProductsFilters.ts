import { useSelector } from 'react-redux';
import { useCallback, type ChangeEvent } from 'react';
import { useDebounce } from '@/shared/lib/hooks/useDebounce';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch';
import { getProductsPageLimit, getProductsPageSearch, getProductsPageSortBy, getProductsPageSortOrder, getProductsPageTotal } from '../../model/selectors/productsPageSelectors';
import { fetchProductsList } from '../../model/services/fetchProductsList';
import { productsPageActions } from '../../model/slice/productsPageSlice';
import type { SortFields } from '../../model/types/articlesPageTypes';



export function useProductsFilters() {
    const sortBy = useSelector(getProductsPageSortBy);
    const order = useSelector(getProductsPageSortOrder);
    const search = useSelector(getProductsPageSearch);
    const limit = useSelector(getProductsPageLimit)
    const pagesCount = useSelector(getProductsPageTotal)


    const dispatch = useAppDispatch();

    const fetchData = useCallback(() => {
        dispatch(fetchProductsList());
    }, [dispatch]);

    const debouncedFetchData = useDebounce(fetchData, 500);

    const onChangePage = useCallback((event: unknown, skip: number) => {
            dispatch(productsPageActions.setPage(skip * limit - limit))
            fetchData()
    }, [dispatch, fetchData])


    const handleRequestSort = (
          event: React.MouseEvent<unknown>,
          property: SortFields
        ) => {
          const isAsc = sortBy === property && order === 'asc';
          dispatch(productsPageActions.setSortOrder(isAsc ? 'desc' : 'asc'));
          dispatch(productsPageActions.setSortBy(property));
          dispatch(productsPageActions.setPage(0))
          fetchData();
        };

    const onChangeSearch = useCallback(
        (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>) => {
            dispatch(productsPageActions.setQuery(event.target.value));
            dispatch(productsPageActions.setPage(0));
            debouncedFetchData();
        },
        [dispatch, debouncedFetchData],
    );

    const refreshProductsList = useCallback(() => {
        dispatch(productsPageActions.setQuery(''));
        dispatch(productsPageActions.setPage(0));
        dispatch(productsPageActions.setSortOrder('asc'));
        dispatch(productsPageActions.setSortBy('name'));
        fetchData();
    }, [dispatch, fetchData])

    const sortByName = useCallback((event: any) => {
        dispatch(productsPageActions.setPage(0));
        dispatch(productsPageActions.setSortOrder(order === 'asc' ? 'desc' : 'asc'));
        dispatch(productsPageActions.setSortBy('name'));
        fetchData();
    }, [dispatch, fetchData, order])



    return {
        sortBy,
        order,
        search,
        pagesCount,
        onChangePage,
        onChangeSearch,
        handleRequestSort,
        refreshProductsList,
        sortByName
    };
}
