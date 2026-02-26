import type { ProductCardHOCProps } from "../interfaces/interfaces";
import { ProductCard as ProductCardHOC } from "./ProductCard";

export { ProductImage } from "./ProductImage";
export { ProductButtons } from "./ProductButtons";
export { ProductTitle } from "./ProductTitle";

import { ProductImage } from "./ProductImage";
import { ProductButtons } from "./ProductButtons";
import { ProductTitle } from "./ProductTitle";

export const ProductCard: ProductCardHOCProps = Object.assign(ProductCardHOC,{
  Title: ProductTitle,
  Image: ProductImage,
  Buttons: ProductButtons,
})

export default ProductCard;