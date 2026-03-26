import { createAsyncThunk } from '@reduxjs/toolkit'
import type { ThunkConfig } from '@/app/store/stateSchema';
import { addArticleFormActions } from '../slice/AddArticleFormSlice';



interface addArticleProps {
    title: string,
    price: number,
    brand: string,
    sku: string,
}

export const addArticleService = createAsyncThunk<boolean | undefined, addArticleProps, ThunkConfig<string>>(
  'article/addArticle',
  //@ts-ignore
  async (props, thunkApi) => {
    
    const { title, price, brand, sku } = props
    const { extra, dispatch, rejectWithValue } = thunkApi;

    
    try {
      
    
      const response = extra.api.post(`/products/add`, 
        { title, price, brand, sku }, 
        { headers: { 'Content-Type': 'application/json' } })


      const addedArticle = (await response).data
      

    if(addedArticle) {
        return dispatch(addArticleFormActions.setAddArticleSuccess(true))
    } else {    
        return dispatch(addArticleFormActions.setAddArticleError('Ошибка при добавлении товара'))
    }
        

    } catch (error) {
      return rejectWithValue('Ошибка при добавлении товара')
    }

  },
)


