import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import { useCallback, useEffect, useState, type ChangeEvent } from 'react'
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch'
import { fetchUser } from '@/entities/user/model/services/fetchUser'
import type { StateSchema } from '@/app/store/stateSchema'
import { useSelector } from 'react-redux'
import { userActions } from '@/entities/user/model/slice/userSlice'
import { useNavigate } from 'react-router-dom'
import { RoutePath } from '@/app/router/config/routerConfig'
import { getToken } from '@/entities/user/model/selectors/userSelectors'
import Icon from '@mui/material/Icon'
import LoginFormTopIcon from '@/shared/assets/icons/Frame 1.svg'
import UserIcon from '@/shared/assets/icons/user-icon.svg'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@/shared/assets/icons/Group 1.svg'
import LockIcon from '@/shared/assets/icons/lock-03.svg'
import FormControl from '@mui/material/FormControl'
import OutlinedInput from '@mui/material/OutlinedInput'
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';



export const LoginForm = () => {
  const dispatch = useAppDispatch()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [emptyUsernameError, setEmptyUsernameError] = useState(false)
  const [noPasswordError, setNoPasswordError] = useState(false)
  const [checkBoxIsChecked, setCheckBoxIsChecked] = useState(false)
  const user = useSelector((state: StateSchema) => state.user.authData)
  const loginError = useSelector((state: StateSchema) => state.user.error)
  const token = useSelector(getToken)
  const navigate = useNavigate()

  useEffect(() => {
    if(user) {
      setUsername('')
      setPassword('')
    }
  }, [user])

  useEffect(() => {
    if(token) {
      navigate(RoutePath.main)
    }
  }, [token])



    const onChangeLogin = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
    }, [])

    const onDeleteLoginInput = useCallback(() => {
      setUsername('');
    }, [])

    const onChangePassword = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    }, [])

    const handleClickShowPassword = () => setShowPassword(() => !showPassword);

    const loginOnFocusHandler = useCallback(() => {
      setEmptyUsernameError(false)
    }, [])

    const passwordOnFocusHandler = useCallback(() => {
      setNoPasswordError(false)
    }, [])

    const onCheckedHandler = useCallback(() => {
      setCheckBoxIsChecked(!checkBoxIsChecked)
    }, [checkBoxIsChecked])

    const loginHandler = useCallback(async () => {
      
      if(!username) {
        setEmptyUsernameError(true)
        return
      }
      if(!password) {
        setNoPasswordError(true)
        return
      }

      if(checkBoxIsChecked) {
        dispatch(userActions.setRememberMe(true))
      }
      await dispatch(fetchUser({username, password}))

    }, [username, password, user, token, checkBoxIsChecked])

    return (
      <Card sx={{ minWidth: 275}}>
        {/* Логотип */}
          <Box sx={{display: 'flex', justifyContent: 'center', mt: '48px', mb: 0}}>
           <Icon sx={{width: '52px', height: '52px'}}>
                <img src={LoginFormTopIcon} height={52} width={52}/>
            </Icon>
          </Box>

      {/* Начинка */}
      <CardContent sx={{ minWidth: 275, mt: 0, display: 'flex', 
        flexDirection: 'column', justifyContent: 'center', padding: '0 40px 40px 40px', gap: 2 }}>

        {/* Шапка */}
        <Box sx={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', mb: '20px'}}>
          <Typography variant="h5" component="div">
          Добро пожаловать!
        </Typography>
        <Typography sx={{ color: '#E0E0E0', fontSize: 14 }}>
          Пожалуйста, авторизуйтесь
        </Typography>
        </Box>

        {/* Логин */}
        <Box sx={{width: '100%'}}>
          <div>
        <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
          Логин
        </Typography>
          </div>
 
              <div>
        <FormControl sx={{ width: '100%' }} variant="outlined">
          <OutlinedInput
            id="outlined-adornment-weight"
            startAdornment={
                <InputAdornment position="start">
                    <Icon>
                        <img src={UserIcon} height={25} width={25}/>
                    </Icon> 
                
              </InputAdornment>
            }
            endAdornment={<InputAdornment position="end">
                <IconButton
                  onClick={onDeleteLoginInput}
                  edge="end"
                >
                    <Icon>
                        <img src={DeleteIcon} />
                    </Icon> 
                </IconButton>
            </InputAdornment>}
            onChange={onChangeLogin}
          onFocus={loginOnFocusHandler}
            value={username}

          />
        </FormControl>
      </div>
        {
          emptyUsernameError ? <Typography sx={{color: 'red'}}>Обязательное поле!</Typography> : null
        }
        </Box>




        {/* Пароль */}
          <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
          Пароль
        </Typography>
          <Box sx={{width: '100%'}}>
        <FormControl sx={{ width: '100%' }} variant="outlined">
          <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? 'text' : 'password'}
                    onChange={onChangePassword}
                    onFocus={passwordOnFocusHandler}
                    value={password}
                        startAdornment={
                <InputAdornment position="start">
                    <Icon>
                        <img src={LockIcon} height={25} width={25}/>
                    </Icon> 
                
              </InputAdornment>
            }
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={handleClickShowPassword}
                  edge="end"
                >
                  {showPassword ? <Visibility sx={{color: '#E0E0E0'}}/> : <VisibilityOff sx={{color: '#E0E0E0'}}/>}
                </IconButton>
              </InputAdornment>
            }
          />
        </FormControl> 
            </Box>
        {
          noPasswordError ? <Typography sx={{color: 'red'}}>Обязательное поле!</Typography> : null
        }


        {/* Запомнить данные */}
        <Box>
            <FormControlLabel 
            sx={{color: '#E0E0E0'}}
            control={<Checkbox checked={checkBoxIsChecked} onChange={onCheckedHandler}/>} 
            label="Запомнить данные" />
        </Box>
        {
          loginError ? <Typography sx={{color: 'red'}}>{loginError}</Typography> : null
        }


        {/* Кнопка входа */}
        <Box sx={{width: '100%'}}>
          <Button sx={{width: '100%'}} variant="contained" onClick={loginHandler}>Войти</Button>
        </Box>


        {/* Футер */}
        <Box sx={{display: 'flex', justifyContent: "center", alignItems: "center", mt: 2, minWidth: 275}}>
          <Box sx={{flexGrow: 1}}>
            <hr style={{border: '1px solid #E0E0E0'}}/>
          </Box>
          <Box sx={{color: '#E0E0E0'}}>
            &nbsp;&nbsp;или&nbsp;&nbsp;
          </Box>
          <Box sx={{flexGrow: 1}}>
            <hr style={{border: '1px solid #E0E0E0'}}/>
          </Box>
        </Box>
        <Box sx={{display: 'flex', justifyContent: 'center'}}>
          <Typography>
            Нет акаунта?&nbsp;
            <Link>Создать.</Link>
          </Typography>
        </Box>
      </CardContent>
    </Card>
    )
}

