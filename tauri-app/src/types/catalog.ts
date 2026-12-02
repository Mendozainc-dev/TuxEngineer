export interface CatalogSearchResult {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Career {
  id: string;
  name: string;
  slug: string;
}

export interface CatalogApplication extends CatalogSearchResult {
  image_url: string | null;
}

export interface CareerCollection {
  id: string;
  name: string;
  applications: CatalogApplication[];
}

export interface CareerCatalog {
  groups: CareerCollection[];
  combos: CareerCollection[];
}
