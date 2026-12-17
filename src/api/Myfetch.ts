export interface ApiFetchParams {
    baseUrl?: string;
    endpoint?: string;
} 

export async function MyFetch <T = unknown> ({
    baseUrl = "",
    endpoint = "",
} : ApiFetchParams = {}) : Promise<T> {

    // Rimuove eventuali / finali da baseUrl
  const cleanBase = baseUrl.replace(/\/+$/, "");
  // Rimuove eventuali / iniziali da endpoint
  const cleanEndpoint = endpoint.replace(/^\/+/, "");
  // Aggiunge / solo se cleanEndpoint non è vuoto
  const url = cleanEndpoint ? `${cleanBase}/${cleanEndpoint}` : cleanBase;

  const response = await fetch(url)

  if(!response.ok) {
    throw new Error(`Errore HTTP ${response.status}`)
  }

  return (await response.json()) as T;
}