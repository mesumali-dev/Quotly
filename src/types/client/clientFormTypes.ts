import type { clientsType } from "../clientTypes";

export interface ClientPayload {
  clientName: string;
  clientAddress: string;
  clientPhone: string;
  clientType: string;
  clientEmail?: string;
}

export interface ClientActionResult<TData = clientsType> {
  success: boolean;
  message?: string;
  data?: TData;
}
