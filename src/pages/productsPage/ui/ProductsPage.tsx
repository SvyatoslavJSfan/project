
import { ProductsPageLayout } from "./ProductsPageLayout"
import { ProductsList } from "./ProductsList"

export const ProductsPage = () => {



    return (
        <>
        <ProductsPageLayout children={<ProductsList/>}/>
        </>
        
    )
}