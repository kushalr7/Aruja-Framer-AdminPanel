// src/features/catalog/types.ts

export interface Brand {
  id: number;
  name: string;
  description: string;
  slug: string;
  status: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  isActive: boolean;
}

export interface Subcategory {
  id: number;
  categoryId: number;
  name: string;
  isActive: boolean;
}

// 🔹 Full Product Interface based on UI
// export interface Product {
//   id: number;
//   brandId: number;
//   categoryId: number;
//   subcategoryId: number;

//   productName: string;
//   tax: number | string;
//   type: "Packet" | "Loose";
//   measurement: number;
//   unit: string;

//   price: number;
//   discountedPrice?: number;

//   stock: number;
//   stockUnit: string;
//   status: "Available" | "Unavailable";

//   hasVariation: boolean;
//   variationImages?: string[];

//   sku: string;
//   productType: string;
//   manufacturer: string;
//   madeIn: string;

//   isReturnable: boolean;
//   isCancelable: boolean;
//   isCODAllowed: boolean;

//   totalAllowedQuantity?: number;

//   mainImage: string;
//   otherImages?: string[];
//   sizeChart?: string;

//   description: string;
//   shippingInfo: string;
// }

export interface Product {
  id: string;
  name: string;
  brandId: string;
  categoryId: string;
  subCategoryId: string;
  price: number;
  discount?: number;
  stock: number;
  tax?: number;
  status: 'active' | 'inactive' | 'draft';
  sku: string;
  description?: string;
  images?: string[];
  isReturnable?: boolean;
  isCancellable?: boolean;
  createdAt?: string;
}
// 🔹 Product Form Data (for Add / Update)
export interface ProductFormData extends Omit<Product, "id" | "mainImage" | "otherImages" | "sizeChart" | "variationImages"> {
  mainImage: File | null;
  otherImages?: File[];
  sizeChart?: File | null;
  variationImages?: File[];
}
