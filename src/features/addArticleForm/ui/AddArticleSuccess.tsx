import { RoutePath } from "@/app/router/config/routerConfig";
import { useAppDispatch } from "@/shared/lib/hooks/useAppDispatch";
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Snackbar, { type SnackbarCloseReason } from "@mui/material/Snackbar"
import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addArticleFormActions } from "../model/slice/AddArticleFormSlice";

export const AddArticleSuccess = memo(() => {

    const [open, setOpen] = useState(true);
    const navigate = useNavigate()
    const dispath = useAppDispatch()

    const handleClose = (event?: React.SyntheticEvent | Event, reason?: SnackbarCloseReason,) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  const toMainPage = () => {
    dispath(addArticleFormActions.setAddArticleSuccess(undefined))
    navigate(RoutePath.main)
  }

  const toAddOneMoreProduct = () => {
    dispath(addArticleFormActions.setAddArticleSuccess(undefined))
    navigate(RoutePath.add_article)
  }


    return (
        <>
        <Box>
            <Box>
                <Button onClick={toMainPage}>
                    На главную
                </Button>
            </Box>
            <Box>
                <Button onClick={toAddOneMoreProduct}>
                    Добавить ещё товар
                </Button> 
            </Box>
        </Box>
        <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          Товар успешно добавлен!
        </Alert>
      </Snackbar>
        </>

    )
})
