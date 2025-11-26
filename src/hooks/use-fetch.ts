import {
  IHUseFetchInterface,
  UseFetchResponse,
} from "@/interfaces/api-interface";
import { useEffect, useState } from "react";

export const UseFetch = <T>({
  dependencies,
  apiFunction,
}: IHUseFetchInterface): UseFetchResponse<T> => {
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<any | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchData = async () => {
    try {
      const fetch = await apiFunction();
      setData(fetch.data);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData()
  }, [...(dependencies || [])]);

  return { data, isLoading, error };
};
