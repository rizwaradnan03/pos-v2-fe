export const storageSessionStorageSetItem = ({key, value}: {key: string, value: any}) => {
    sessionStorage.setItem(key, value)
}

export const storageSessionStorageGetItem = ({key}: {key: string}) => {
    return sessionStorage.getItem(key)
}

export const storageSessionStorageClearItem = () => {
    sessionStorage.clear()
}

export const storageSessionStorageRemoveItem = ({key}: {key: string}) => {
    sessionStorage.removeItem(key)
}