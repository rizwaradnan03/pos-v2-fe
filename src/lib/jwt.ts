import { IJwtToken } from "@/interfaces/jwt-interface";
import {
  storageCookieStorageClearItem,
  storageCookieStorageGetItem,
  storageCookieStorageSetItem,
} from "./storage/cookie-storage";
import {
  storageLocalStorageGetItem,
  storageLocalStorageRemoveItem,
  storageLocalStorageSetItem,
} from "./storage/local-storage";
import * as jwt from "jwt-decode";

export const jwtGetDecodedAccessToken = (): IJwtToken | undefined => {
  const token = storageLocalStorageGetItem({ key: "access_token" });
  if (!token) {
    return undefined;
  }

  return jwt.jwtDecode(token) as IJwtToken;
};

export const jwtGetAccessToken = (): string | undefined => {
  const accessToken = storageLocalStorageGetItem({ key: "access_token" });
  if (!accessToken) {
    return undefined;
  }

  return accessToken;
};

export const jwtSetAccessToken = ({ token }: { token: string }) => {
  storageLocalStorageSetItem({ key: "access_token", value: token });
};

export const jwtClear = () => {
  storageLocalStorageRemoveItem({ key: "access_token" });
  storageCookieStorageClearItem({ key: "refresh_token" });
};

export const jwtGetRefreshToken = (): string | undefined => {
  const refreshToken = storageCookieStorageGetItem({ key: "refresh_token" });

  if (!refreshToken) {
    return undefined;
  }

  return refreshToken;
};

export const jwtSetRefreshToken = ({ token }: { token: string }) => {
  storageCookieStorageSetItem({
    key: "refresh_token",
    value: token,
    expiresIn: Number(import.meta.env.VITE_REFRESH_TOKEN_EXPIRED),
  });
};
