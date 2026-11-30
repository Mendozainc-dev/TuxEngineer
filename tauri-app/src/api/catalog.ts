import type { Career, CatalogSearchResult } from "../types/catalog";

const catalogUrl = "https://esqczajdqcdbkycsijgd.supabase.co/rest/v1";

async function readCatalog<T>(table: "applications" | "categories", params: URLSearchParams, signal: AbortSignal): Promise<T[]> {
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (typeof key !== "string" || !key.startsWith("sb_publishable_")) {
    throw new Error("Falta configurar la clave pública del catálogo.");
  }

  const response = await fetch(`${catalogUrl}/${table}?${params}`, { headers: { apikey: key }, signal });
  if (!response.ok) throw new Error("No se pudo consultar el catálogo.");
  return response.json() as Promise<T[]>;
}

export async function getCatalogUpdatedAt(signal: AbortSignal) {
  const [application] = await readCatalog<{ updated_at: string }>(
    "applications",
    new URLSearchParams({ select: "updated_at", order: "updated_at.desc", limit: "1" }),
    signal,
  );
  return application?.updated_at ?? null;
}

export function searchCatalog(query: string, signal: AbortSignal) {
  // PostgREST accepts quoted values inside or(). Escape its quoting and SQL LIKE separately.
  const pattern = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
  const value = `"${pattern.replace(/[\\"]/g, "\\$&")}"`;
  return readCatalog<CatalogSearchResult>(
    "applications",
    new URLSearchParams({
      select: "id,name,slug,description",
      or: `(name.ilike.${value},slug.ilike.${value})`,
      order: "name.asc,id.asc",
      limit: "12",
    }),
    signal,
  );
}


export function getCareers(signal: AbortSignal) {
  return readCatalog<Career>(
    "categories",
    new URLSearchParams({ select: "id,name,slug", order: "name.asc,id.asc" }),
    signal,
  );
}
