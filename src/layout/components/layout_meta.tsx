 
import { useEffect, useMemo, useState } from 'react';
import lodash from "lodash";
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useLocation } from "react-router-dom";
// components
// actions
// selector
// function
// constants
import { DEFAULT_META, getCustomMeta, items } from '@contants';
// styled


const LayoutMeta = () => {
    // -------------------------- VAR ---------------------------
    const { pathname } = useLocation()
    const { t } = useTranslation()
    // -------------------------- STATE -------------------------
    const [ selectedMenu, setSelectedMenu ] = useState<string|null>(null)
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const pageMeta = getCustomMeta(pathname) || {}
    const { title: pageTitle, description, image } = { ...DEFAULT_META, ...pageMeta }
    // -------------------------- EFFECT ------------------------
    const menuItems = useMemo(() => {
        return items(t)
    }, [t])
    useEffect(() => {
        if(!menuItems) return
        menuItems.forEach(( menu ) => {
            if(menu?.children) {
                const children = menu?.children ?? []
                if(children?.length) {
                    const findItem = children?.find((dt) => lodash.isEqual(pathname, dt?.url))
                    if(findItem) {
                        setSelectedMenu(findItem?.label ?? "")
                    }
                }
            } else {
                const findItem = menuItems?.find((dt) => lodash.isEqual(pathname, dt?.url))
                setSelectedMenu(findItem?.label ?? "")
            }
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[pathname])
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Helmet>
            <title>{selectedMenu || pageTitle}</title>
            <meta name="description" content={description}/>
            <meta property="og:title" content={pageTitle} />
            <meta property="og:image" content={image} />
        </Helmet>
    )
}
export default LayoutMeta



    
    