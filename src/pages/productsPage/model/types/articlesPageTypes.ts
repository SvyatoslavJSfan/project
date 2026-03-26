import type { Article } from "@/entities/article";

export type SortFields = "name" | "vendor" | "rating" | "price"

export type SortOrder = 'desc' | 'asc'

export interface ProductsPageState {
  isLoading?: boolean,
  error?: string | null,
  articles?: Article[],
  total: number,
  sortBy: SortFields,
  sortOrder: SortOrder,

  limit?: number,
  skip: number,
  query?: string
}


