import { useLang, type PageKey } from "@/lib/i18n";
import { useSeo } from "@/lib/seo";
import { publicHead } from "@/lib/publicHead";

export function Seo({ page }: { page: PageKey }) {
  useSeo(publicHead(page, useLang()));
  return null;
}
