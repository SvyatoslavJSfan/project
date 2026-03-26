import { useAppDispatch } from "@/shared/lib/hooks/useAppDispatch"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { useState } from "react"
import { addArticleService } from "../model/services/addArticleService"
import { useSelector } from "react-redux"
import { getAddArticleFormError, getAddArticleFormLoading, getAddArticleFormSuccess } from "../model/selectors/addArticleFormSelectors"
import { AddArticleError } from "./AddArticleError"
import { AddArticleSuccess } from "./AddArticleSuccess"
import { useNavigate } from "react-router-dom"


export const AddArticleForm = () => {

    // Наименование, цена, вендор, артикул   

    const addArticleError = useSelector(getAddArticleFormError)
    const addArticleSuccess = useSelector(getAddArticleFormSuccess)
    const addArticleIsLoading = useSelector(getAddArticleFormLoading)

    const [articleName, setArticleName] = useState('')
    const [articlePrice, setArticlePrice] = useState<number | string>('')
    const [articleVendor, setArticleVendor] = useState('')
    const [articleArticle, setArticleArticle] = useState('')
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const [emptyArticleNameFieldError, setEmptyArticleNameFieldError] = useState(false)
    const [emptyArticlePriceFieldError, setEmptyArticlePriceFieldError] = useState(false)
    const [emptyArticleVendorFieldError, setEmptyArticleVendorFieldError] = useState(false)
    const [emptyArticleArticleFieldError, setEmptyArticleArticleFieldError] = useState(false)
    const [negativericeError, setNegativePriceError] = useState(false)


    const onChangeArticleName = (e: React.ChangeEvent<HTMLInputElement>) => {
        setArticleName(e.target.value)
    }

    const onChangeArticlePrice = (e: React.ChangeEvent<HTMLInputElement>) => {
        const price = Number.parseFloat(e.target.value)
        if(price < 0) {
            setNegativePriceError(true)
            return
        }
        setNegativePriceError(false)
        setArticlePrice(Number.parseFloat(e.target.value))
    }

    const onChangeArticleVendor = (e: React.ChangeEvent<HTMLInputElement>) => {
        setArticleVendor(e.target.value)
    }

    const onChangeArticleArticle = (e: React.ChangeEvent<HTMLInputElement>) => {
        setArticleArticle(e.target.value)
    }

    const onChangeArticleOnFocusHandler = () => {
        setEmptyArticleNameFieldError(false)
    }

    const onChangeArticlePriceOnFocusHandler = () => {
        setEmptyArticlePriceFieldError(false)
    }

    const onChangeArticleVendorOnFocusHandler = () => {
        setEmptyArticleVendorFieldError(false)
    }

    const onChangeArticleArticleOnFocusHandler = () => {
        setEmptyArticleArticleFieldError(false)
    }

    const onAddArticleHandler = () => {
        if(!articleName) {
            setEmptyArticleNameFieldError(true)
            return
        }
        if(!articlePrice) {
            setEmptyArticlePriceFieldError(true)
            return
        }
        if(!articleVendor) {
            setEmptyArticleVendorFieldError(true)
            return
        }
        if(!articleArticle) {
            setEmptyArticleArticleFieldError(true)
            return
        }

        dispatch(addArticleService({
                title: articleName,
                price: Number(articlePrice),
                brand: articleVendor,
                sku: articleArticle
        }))

        setArticleName('')
        setArticlePrice('')
        setArticleVendor('')
        setArticleArticle('')


    }

    const onCancelAddArticle = () => {
        setArticleName('')
        setArticlePrice('')
        setArticleVendor('')
        setArticleArticle('')
        navigate(-1)
    }

    if(addArticleError) {
        return <AddArticleError />
    }

    if(addArticleSuccess) {
        return <AddArticleSuccess/>
    }

    if(addArticleIsLoading) {
        return <Typography>Загрузка...</Typography>
    }

    return (
        <Card sx={{ minWidth: 275}}>
      <CardContent sx={{display: 'flex', flexDirection: 'column', gap: 2}}>
        <Typography variant="h5" component="div">
          Форма добавления товара
        </Typography>
        {/* Наименование товара */}
        <Box>
        <TextField id="standard-basic" variant="outlined" 
        onChange={onChangeArticleName}
        onFocus={onChangeArticleOnFocusHandler}
        value={articleName}
        placeholder="Наименование товара"
        />
        {
          emptyArticleNameFieldError ? <Typography sx={{color: 'red'}}>Обязательное поле!</Typography> : null
        }
        </Box>

        {/* Цена товара */}
        <Box>
        <TextField id="standard-basic" variant="outlined" type="number"
        onChange={onChangeArticlePrice}
        onFocus={onChangeArticlePriceOnFocusHandler}
        value={articlePrice}
        placeholder="Цена товара"
        />
        {
          emptyArticlePriceFieldError ? <Typography sx={{color: 'red'}}>Обязательное поле!</Typography> : null
        }
        {
          negativericeError ? <Typography sx={{color: 'red'}}>Цена не может быть отрицательной!</Typography> : null
        }
        </Box>

        {/* Вендор товара */}
        <Box>
        <TextField id="standard-basic" variant="outlined" 
        onChange={onChangeArticleVendor}
        onFocus={onChangeArticleVendorOnFocusHandler}
        value={articleVendor}
        placeholder="Продавец"
        />
        {
          emptyArticleVendorFieldError ? <Typography sx={{color: 'red'}}>Обязательное поле!</Typography> : null
        }
        </Box>

        {/* Артикул товара */}
        <Box>
        <TextField id="standard-basic" variant="outlined" 
        onChange={onChangeArticleArticle}
        onFocus={onChangeArticleArticleOnFocusHandler}
        value={articleArticle}
        placeholder="Артикул"
        />
        {
          emptyArticleArticleFieldError ? <Typography sx={{color: 'red'}}>Обязательное поле!</Typography> : null
        }
        </Box>

        <Box sx={{display: 'flex', gap: 1}}>
          <Button variant="contained" onClick={onAddArticleHandler}>Добавить</Button>
          <Button variant="contained" color="error" onClick={onCancelAddArticle}>Отмена</Button>
        </Box>

      </CardContent>
    </Card>
    )
}