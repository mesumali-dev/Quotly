import type { Term } from "@/sanity/queries/terms";

export interface TermPayload {
  title: string;
  content: string;
  order: number;
}

export interface TermActionResult<TData = Term> {
  success: boolean;
  message?: string;
  data?: TData;
}
