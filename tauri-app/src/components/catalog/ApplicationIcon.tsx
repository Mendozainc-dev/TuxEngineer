import { Package } from "lucide-react";
import type { CatalogApplication } from "../../types/catalog";

export default function ApplicationIcon({ imageUrl }: { imageUrl: CatalogApplication["image_url"] }) {
  return (
    <span className="career-app__icon">
      {imageUrl?.startsWith("https://")
        ? <img src={imageUrl} width={24} height={24} alt="" loading="lazy" referrerPolicy="no-referrer" />
        : <Package size={17} aria-hidden="true" />}
    </span>
  );
}
