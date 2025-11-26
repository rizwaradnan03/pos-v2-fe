import { IDate } from "../date-interface";

export interface ISBlog extends IDate {
  id: string;
  title: string;
  slug: string;
  content: string;
  isActive: boolean;
}