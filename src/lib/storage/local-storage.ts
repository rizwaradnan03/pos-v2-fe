export const storageLocalStorageSetItem = ({key, value}: {key: string, value: any}) => {
    localStorage.setItem(key, value)
}

export const storageLocalStorageGetItem = ({key}: {key: string}) => {
    return localStorage.getItem(key)
}

export const storageLocalStorageClearItem = () => {
    localStorage.clear()
}

export const storageLocalStorageRemoveItem = ({key}: {key: string}) => {
    localStorage.removeItem(key)
}