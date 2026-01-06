import { type PageMeta, type PathList } from "@types"
import { APP_URL } from "../enums"

export const DEFAULT_META: PageMeta = {
    title: `Gift Cards`,
    image: 'https://www.giftcards.vn/assets/thumb-nail-DhT93QpK.png',
    description: 'Gift Cards',
}

const getPathList = (): PathList => {
    return {
        paths: {
            [APP_URL.HOME]: { title: "Trang chủ" },
        },
        defaultTitleSuffix: "Gift Cards",
    }
}

export const getCustomMeta = (pathname:string) => {
    const pathList = getPathList()
    const pathMetadata = pathList.paths[pathname]
    if (pathMetadata) {
        return {
            title: `${pathMetadata.title} | ${pathList.defaultTitleSuffix}`,
            ...(pathMetadata.description && { description: pathMetadata.description }),
        }
    }        
    return null
}