"use server";

import { revalidatePath } from "next/cache";
import { sanityClient } from "@/sanity/lib/sanityClient";
import type { ClientPayload, ClientActionResult } from "@/types/client";
import type { clientsType } from "@/types/clientTypes";

const CLIENTS_PATH = "/ManageClients";

function buildDoc(payload: ClientPayload) {
  return {
    clientName: payload.clientName,
    clientAddress: payload.clientAddress,
    clientPhone: payload.clientPhone,
    clientType: payload.clientType,
    ...(payload.clientEmail?.trim() ? { clientEmail: payload.clientEmail.trim() } : {}),
  };
}

export async function createClient(payload: ClientPayload): Promise<ClientActionResult> {
  try {
    const result = (await sanityClient.create({ _type: "addClient", ...buildDoc(payload) })) as clientsType;
    revalidatePath(CLIENTS_PATH);
    return { success: true, message: "Client saved successfully", data: result };
  } catch (error) {
    console.error("createClient error:", error);
    return { success: false, message: "Failed to save client" };
  }
}

export async function updateClient(id: string, payload: ClientPayload): Promise<ClientActionResult> {
  try {
    const patch = sanityClient.patch(id).set({
      clientName: payload.clientName,
      clientAddress: payload.clientAddress,
      clientPhone: payload.clientPhone,
      clientType: payload.clientType,
    });

    if (payload.clientEmail?.trim()) {
      patch.set({ clientEmail: payload.clientEmail.trim() });
    } else {
      patch.unset(["clientEmail"]);
    }

    const result = await patch.commit<clientsType>();
    revalidatePath(CLIENTS_PATH);
    return { success: true, message: "Client updated successfully", data: result };
  } catch (error) {
    console.error("updateClient error:", error);
    return { success: false, message: "Failed to update client" };
  }
}

export async function deleteClient(id: string): Promise<ClientActionResult> {
  try {
    if (!id) return { success: false, message: "Invalid client id" };
    await sanityClient.delete(id);
    revalidatePath(CLIENTS_PATH);
    return { success: true, message: "Client deleted successfully" };
  } catch (error) {
    console.error("deleteClient error:", error);
    return { success: false, message: "Client deletion failed" };
  }
}
