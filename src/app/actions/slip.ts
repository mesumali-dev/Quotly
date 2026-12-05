"use server";

import { revalidatePath } from "next/cache";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type { SlipPayload, SlipActionResult } from "@/types/slip";
import type { SlipType } from "@/types/slipTypes";

const SLIPS_PATH = "/ManageSlips";

function buildDoc(payload: SlipPayload) {
  return {
    slipNumber: payload.slipNumber,
    refInvoiceNumber: payload.refInvoiceNumber,
    paymentDate: payload.paymentDate,
    payerName: payload.payerName,
    payerContact: payload.payerContact,
    paymentMode: payload.paymentMode,
    totalAmount: payload.totalAmount,
    totalReceived: payload.totalReceived,
    lastReceived: payload.lastReceived,
    pendingAmount: payload.pendingAmount,
    paymentPurpose: payload.paymentPurpose,
    paymentOption: payload.paymentOption,
  };
}

export async function createSlip(payload: SlipPayload): Promise<SlipActionResult> {
  try {
    const result = (await sanityClient.create({ _type: "addSlip", ...buildDoc(payload) })) as SlipType;
    revalidatePath(SLIPS_PATH);
    return { success: true, message: "Payment slip added successfully", data: result };
  } catch (error) {
    console.error("createSlip error:", error);
    return { success: false, message: "Failed to add payment slip" };
  }
}

export async function updateSlip(id: string, payload: SlipPayload): Promise<SlipActionResult> {
  try {
    const result = await sanityClient.patch(id).set(buildDoc(payload)).commit<SlipType>();
    revalidatePath(SLIPS_PATH);
    return { success: true, message: "Slip updated successfully", data: result };
  } catch (error) {
    console.error("updateSlip error:", error);
    return { success: false, message: "Failed to update slip" };
  }
}

export async function deleteSlip(id: string): Promise<SlipActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid slip id" };
    await sanityClient.delete(id);
    revalidatePath(SLIPS_PATH);
    return { success: true, message: "Payment slip deleted successfully" };
  } catch (error) {
    console.error("deleteSlip error:", error);
    return { success: false, message: "Payment slip deletion failed" };
  }
}
