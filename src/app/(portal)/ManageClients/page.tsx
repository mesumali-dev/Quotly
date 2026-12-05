import ManageClientsClient from "@/components/Client/ManageClientsClient";
import { fetchClients } from "@/sanity/queries/client";

export const revalidate = 0;

export default async function ManageClientsPage() {
  const clients = await fetchClients();
  return <ManageClientsClient initialClients={clients} />;
}
