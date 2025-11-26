import Cookies from "js-cookie"

export const storageCookieStorageSetItem = ({key, value, expiresIn}: {key: string, value: string, expiresIn: number}) => {
    Cookies.set(key, value, {expires: expiresIn})
}

export const storageCookieStorageGetItem = ({key}: {key: string}) : any => {
    return Cookies.get(key)
}

export const storageCookieStorageClearItem = ({key}: {key: string}) => {
    Cookies.remove(key)
}