import { createAsyncThunk } from '@reduxjs/toolkit'
import type { Article } from '../../../../entities/article';
import type { ThunkConfig } from '@/app/store/stateSchema';
import { getProductsPageLimit, getProductsPageSearch, getProductsPageSkip, getProductsPageSortBy, getProductsPageSortOrder } from '../selectors/productsPageSelectors';
import { productsPageActions } from '../slice/productsPageSlice';





export const fetchProductsList = createAsyncThunk<Article[], void, ThunkConfig<string>>(
  'articles/fetchArticles',
  async (_, thunkApi) => {


    const { extra, rejectWithValue, getState, dispatch } = thunkApi;
    
    const limit = getProductsPageLimit(getState())
    const sortBy = getProductsPageSortBy(getState())
    const sortOrder = getProductsPageSortOrder(getState())
    const skip = getProductsPageSkip(getState())
    const query = getProductsPageSearch(getState())

    try {
    
      const response = extra.api.get(`/products/search?q=${query}&limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${sortOrder}`)
      const articles = (await response).data

      dispatch(productsPageActions.setNumberOfPages(articles.total))
      
    return articles.products;

    } catch (error) {
      return rejectWithValue('error')
    }

  },
)


