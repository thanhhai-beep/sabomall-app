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
  }
}

interface IShopAttributes {
  name: string
  discount_percent: number
  createdAt: string
  title?: string
  updatedAt: string
  publishedAt: string
  url: string | null
  image: ImageData
}

export interface IShopData {
  id: number
  attributes: IShopAttributes
}

export interface IBlocks {
  id: number
  title?: string
  __component: string
  name?: string
  type?: string
  code?: string
  products?: {
    data: IStrapiProductData[]
  }
  shops?: {
    data: IShopData[]
  }
  image?: ImageData // Có thể có hoặc không có hình ảnh
  banners?: {
    data: IStrapiBanner[]
  }
  shortcuts?: {
    data: IShortcutResponse[]
  }
}
export interface IStrapiBanner {
  id: number
  attributes: {
    url: string
    image: {
      data: ImageData
    }
    image_mobile: {
      data: ImageData
    }
  }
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

export interface IShortcutResponse {
  id: number
  attributes: {
    title: string
    url: string
    createdAt: string
    updatedAt: string
    publishedAt: string
    image: {
      data: ImageData
    }
    market_places: {
      data: MarketPlace[]
    }
  }
}
export interface ICategoryResponse {
  id: number
  attributes: {
    name: string
    createdAt: string
    keyword: string
    updatedAt: string
    publishedAt: string
    url: string | null
    icon_fa: string | null
    icon_mobile: {
      data: ImageAttributes | null
    }
    icon: {
      data: ImageAttributes | null
    }
    parent: {
      data: ICategoryResponse[]
    }
  }
  children?: ICategoryResponse[] | null
}
