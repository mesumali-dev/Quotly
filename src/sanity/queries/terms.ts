import { sanityClient } from "@/sanity/lib/sanityClient";

export interface Term {
  _id: string;
  title: string;
  content: string;
  order?: number;
}

const TERMS_QUERY = `*[_type == "termsConditions"] | order(order asc)`;

export async function fetchTerms(): Promise<Term[]> {
  const data = await sanityClient.fetch<Term[]>(TERMS_QUERY);
  return data || [];
}
