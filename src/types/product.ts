import type { BaseEntity, PaginationParams, SearchParams, SortParams } from "./api";

// Product Image interface
export interface ProductImage {
  public_id: string;
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

// Product Variant interface
export interface ProductVariant extends BaseEntity {
  name: string;
  value: string;
  price?: number;
  stock?: number;
  sku?: string;
}

// Category interface
export interface Category extends BaseEntity {
  name: string;
  slug: string;
  description?: string;
  image?: ProductImage;
  parentCategory?: Category | string;
  subcategories?: Category[];
  children?: Category[];
  productCount?: number;
  isActive?: boolean;
  order?: number;
}

// Product interface
export interface Product extends BaseEntity {
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  basePrice: number;
  salePrice?: number;
  currency?: string;
  category: Category | string;
  totalStock: number;
  images: ProductImage[];
  variants?: ProductVariant[];
  tags: string[];
  isActive: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  averageRating?: number;
  totalReviews?: number;
  weight?: number;
  dimensions?: {
    length?: number;
    width?: number;
    height?: number;
  };
  brand?: string;
  sku?: string;
  barcode?: string;
  status?: "draft" | "published" | "archived";
}

// Product query parameters
export interface ProductFilters extends PaginationParams, SearchParams, SortParams {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  featured?: boolean;
  bestseller?: boolean;
  brand?: string;
  tags?: string[];
  rating?: number;
}

// Product request types
export interface CreateProductRequest {
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  basePrice: number;
  salePrice?: number;
  category: string;
  totalStock: number;
  tags: string[];
  isActive: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  images?: ProductImage[];
  variants?: Omit<ProductVariant, keyof BaseEntity>[];
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: {
    length?: number;
    width?: number;
    height?: number;
  };
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {}

export interface UpdateStockRequest {
  stock: number;
  operation: "set" | "add" | "subtract";
  variantId?: string;
}

// Category request types
export interface CreateCategoryRequest {
  name: string;
  slug: string;
  description?: string;
  parentCategory?: string;
  image?: ProductImage;
  isActive?: boolean;
  order?: number;
}

export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {}

// Related products
export interface RelatedProductsParams {
  limit?: number;
}

// Product search
export interface ProductSearchParams extends SearchParams, PaginationParams {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}