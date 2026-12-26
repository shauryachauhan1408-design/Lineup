import crypto from "node:crypto";
import { convert } from "url-slug";

export const createSlug = (title: string) => {
  return `${convert(title)}-${crypto.randomBytes(3).toString("hex")}`;
};
