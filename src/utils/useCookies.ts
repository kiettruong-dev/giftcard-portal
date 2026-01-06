import { ACCESS_KEY, ACCOUNT_TYPE_KEY, PROCESSING_SECRET, ROLE_KEY, SECRET } from "@contants"
import { cryptoString } from "@utils"
import CryptoJS from "crypto-js"
import Cookies from "js-cookie"

interface SetDataProp {
    data: string, 
    key: string
}

const encryptString = (token: string) => {
    const encryptAccessToken = CryptoJS.AES.encrypt(JSON.stringify({ token }), SECRET)
    const originalAccessToken = encryptAccessToken.toString()
    const str = cryptoString(originalAccessToken, PROCESSING_SECRET)
    return str
}

const decryptString = (token: string) => {
    try {
        const cipherAccessToken = CryptoJS.AES.decrypt(token, SECRET);
        const accessToken = cipherAccessToken.toString(CryptoJS.enc.Utf8);
        return JSON.parse(accessToken)?.token ?? null;
    } catch (error) {
        console.log("Failed with Error:", error)
        return null
    }
    
}

export const useCookie = () => {    
    const setData = ( data: SetDataProp[]) => {
        try {
            data.forEach((item) => {
                if ( item?.data?.length ) {
                    const str = encryptString(item?.data)
                    Cookies.set(item.key, str)
                }
            })
        } catch (error) {
            console.log("Cant not set token:", error)
        }
        
    }
    const removeData = (keys: string[]) => {
        keys.forEach(( item ) => {
            Cookies.remove(item)
        })
        
    }
    return { 
        setData,
        removeData
    } 
}

export const useGetToken = () => {
    const decryptAccessToken = Cookies.get(ACCESS_KEY) || "";
    const decryptRole = Cookies.get(ROLE_KEY) || "";
    const decryptType = Cookies.get(ACCOUNT_TYPE_KEY) || "";
    const strAccess = cryptoString(decryptAccessToken, PROCESSING_SECRET)
    const strRole = cryptoString(decryptRole, PROCESSING_SECRET)
    const strAccount = cryptoString(decryptType, PROCESSING_SECRET)
    try {
        const inputObjectAccess = decryptString(strAccess)
        const inputObjectRole = decryptString(strRole)
        const inputObjectType = decryptString(strAccount)
        return { accessToken: inputObjectAccess, role: inputObjectRole?.toUpperCase(), type: inputObjectType?.toUpperCase() };
    } catch (error) {
        console.log(error)
        return { accessToken: null, role: null, type: null };
    }
    
};