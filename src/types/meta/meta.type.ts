

export interface PageMeta  {
    title: string
    description?: string
    image?: string
}

export interface PathList {
    paths: { [path: string]: { title: string; basePath?: boolean; description?: string } }
    defaultTitleSuffix: string
}
