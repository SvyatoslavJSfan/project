import { createAsyncThunk } from '@reduxjs/toolkit'
import type { ThunkConfig } from '@/app/store/stateSchema';
import type { User } from '../..';
import { userActions } from '../slice/userSlice';
import { getRememberUser } from '../selectors/userSelectors';


interface fetchUserProps {
    username: string,
    password: string
}

export const fetchUser = createAsyncThunk<User, fetchUserProps, ThunkConfig<string>>(
  'user/fetchUser',
 
  async (props, thunkApi) => {

    const {username, password } = props
    const { extra, dispatch, rejectWithValue, getState } = thunkApi;

    const rememberMe = getRememberUser(getState())
    
    try {
      
      const response = extra.api.post(`/auth/login`, 
        { username, password }, 
        { headers: { 'Content-Type': 'application/json' } })


      const user = (await response).data

      
      if(user && rememberMe) {
        localStorage.setItem('token', user.accessToken)
      } else if (user) {
        sessionStorage.setItem('token', user.accessToken)
      }
      
      dispatch(userActions.setAuthData(user))
        
    return user;

   
    } catch (error) {
      return rejectWithValue('Неверный логин или пароль')
    }

  },
)


