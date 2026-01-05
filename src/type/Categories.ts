export interface ICategoryView {
  id?: string
  code: string
  name?: string
  description?: string
  parent?: string
  childs?: ICategoryView[]
  image?: string
  level?: number
}

export interface ICategoryCriterias {
  code?: string
}

export interface ICategoryPageSearchParams extends ICategoryCriterias {
  hasAll?: boolean
  cateLevel?: string | number | undefined
  parent?: string | undefined
}
