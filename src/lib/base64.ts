import { jwtGetAccessToken } from "./jwt";

export const base64EncodeFileToBase64 = async ({ file }: { file: File }) => {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result as string);
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const base64DecodeBase64ToFile = async ({
  base64String,
}: {
  base64String: string;
}) => {
  return Buffer.from(base64String, "base64");
};

export const fileFetchFileAsBase64FromWebUrl = async ({
  fileUrl,
}: {
  fileUrl: string;
}) => {
  const response = await fetch(import.meta.env.VITE_API_URL + fileUrl, {
    headers: {
      Authorization: `Bearer ${jwtGetAccessToken()}`
    }
  });
  const blob = await response.blob();

  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (reader.result && typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject("Gagal membaca file sebagai base64.");
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};
