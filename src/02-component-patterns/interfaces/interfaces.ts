import type {  JSX } from "react";
import type { ProductCardProps } from "../components/ProductCard";
import type { Props as ProductTitleProps } from "../components/ProductTitle";
import type { Props as ProductImageProps } from "../components/ProductImage";
import type { Props as ProductButtonProps } from "../components/ProductButtons";



export interface Product {
  id: string;
  title: string;
  img?: string;
}

export interface ProductContextProps {
  counter: number;
  product: Product;
  increaseBy: (value: number) => void;
}

export interface ProductCardHOCProps {
  ({ children, product }: ProductCardProps): JSX.Element;
  Title:  ( Props: ProductTitleProps ) => JSX.Element;
  Image:  ( Props: ProductImageProps ) => JSX.Element;
  Buttons:( Props: ProductButtonProps) => JSX.Element;
}
