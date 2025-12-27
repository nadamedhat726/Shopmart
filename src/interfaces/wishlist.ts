import { BrandI } from "./brand"
import { CategoryI } from "./category"
import { ProductI } from "./product"
import { SubCategoryI } from "./subcategory"

export interface WishlistResponse {
  status: string
  count: number
  message?: string
  data: WishlistItem[]
}

export interface WishlistItem {
  sold: number
  images: string[]
  subcategory: SubCategoryI[]
  ratingsQuantity: number
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  imageCover: string
  category: CategoryI
  brand: BrandI
  ratingsAverage: number
  createdAt: string
  updatedAt: string
  __v: number
  id: string
}