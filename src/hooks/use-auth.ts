import {jwtDecode} from "jwt-decode"
import { storageLocalStorageGetItem, storageLocalStorageSetItem } from "@/lib/storage/local-storage"

export const UseAuth = ({token}: {token?: string} = {}) => {
  if(token){
    storageLocalStorageSetItem({key: "access_token", value: token})
    return
  }

  const accessToken = storageLocalStorageGetItem({key: 'access_token'})
  if(!accessToken){
    return
  }

  const decodedToken: any = jwtDecode(accessToken)

  if(decodedToken){
    return {...decodedToken}
  }
}