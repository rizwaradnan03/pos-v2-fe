import { TElementType } from "@/types/htmlType";

export interface ISidebarItems {
  title: string;
  url?: string;
  icon?: TElementType;
  type?: "item";
  child?: ISidebarItems[];
}
