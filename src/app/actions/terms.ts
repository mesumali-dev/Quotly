"use server";

import { revalidatePath } from "next/cache";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type { TermPayload, TermActionResult } from "@/types/terms";
import type { Term } from "@/sanity/queries/terms";

const TERMS_PATH = "/TermsConditions";

function buildDoc(payload: TermPayload) {
  return {
    title: payload.title,
    content: payload.content,
    order: Number(payload.order) || 0,
  };
}

export async function createTerm(payload: TermPayload): Promise<TermActionResult> {
  try {
    const result = (await sanityClient.create({ _type: "termsConditions", ...buildDoc(payload) })) as Term;
    revalidatePath(TERMS_PATH);
    return { success: true, message: "Term added successfully", data: result };
  } catch (error) {
    console.error("createTerm error:", error);
    return { success: false, message: "Failed to add term" };
  }
}

export async function updateTerm(id: string, payload: TermPayload): Promise<TermActionResult> {
  try {
    const result = await sanityClient.patch(id).set(buildDoc(payload)).commit<Term>();
    revalidatePath(TERMS_PATH);
    return { success: true, message: "Term updated successfully", data: result };
  } catch (error) {
    console.error("updateTerm error:", error);
    return { success: false, message: "Failed to update term" };
  }
}

export async function deleteTerm(id: string): Promise<TermActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid term id" };
    await sanityClient.delete(id);
    revalidatePath(TERMS_PATH);
    return { success: true, message: "Term deleted successfully" };
  } catch (error) {
    console.error("deleteTerm error:", error);
    return { success: false, message: "Term deletion failed" };
  }
}
