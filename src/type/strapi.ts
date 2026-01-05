interface Attributes {
  name: string
  createdAt: string
  updatedAt: string
  publishedAt: string
}

interface ImageAttributes {
  name: string
  alternativeText: string | null
  caption: string | null
  width: number
  height: number
  formats: {
    small: ImageFormat
    medium: ImageFormat
    thumbnail: ImageFormat
  }
  hash: string
  ext: string
  mime: string
  size: number
  url: string
  previewUrl: string | null
  provider: string
  provider_metadata: any | null // Điều này có thể cần điều chỉnh tùy thuộc vào cách dữ liệu được lưu trữ
  createdAt: string
  updatedAt: string
}
interface ImageData {
  id: number
  attributes: ImageAttributes
}

interface ImageFormat {
  ext: string
  url: string
  hash: string
  mime: string
  name: string
  path: null
  size: number
  width: number
  height: number
  sizeInBytes: number
}

interface MarketPlace {
  id: number
  attributes: Attributes
}

export interface IStrapiProductData {
  id: number
  attributes: {
    name: string
    url: string
    price: number
    sale_price: number
    sold: number | null
    createdAt: string
    updatedAt: string
    publishedAt: string
    image: {
      data: ImageData
    }
    market_places: {
      data: MarketPlace[]
    }
    cost?: string
  }
}

export interface IShopAttributes {
  name: string
  discount_percent: number
  createdAt: string
  updatedAt: string
  publishedAt: string
  url: string | null
  image: ImageData
  category_id?: string
}

export interface IShopData {
  id: number
  attributes: IShopAttributes
}

export interface IBlocks {
  id: number
  __component: string
  name?: string
  code?: string
  products?: {
    data: IStrapiProductData[]
  }
  shops?: {
    data: IShopData[]
  }
  image?: ImageData // Có thể có hoặc không có hình ảnh
}

export interface IPagesData {
  id: number
  attributes: {
    name: string
    createdAt: string
    updatedAt: string
    publishedAt: string
    blocks: IBlocks[]
  }
}

export interface StrapiResponse<T> {
  data: T[]
  meta: {
    pagination: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

interface IBannerAttributes {
  url: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  image: ImageData
}

export interface IBannerData {
  id: number
  data: {
    id: number
    attributes: IBannerAttributes
  }
}
