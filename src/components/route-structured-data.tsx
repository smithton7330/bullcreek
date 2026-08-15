import { JsonLd } from "@/components/json-ld";
import type { SeoPagePath } from "@/content/site";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
} from "@/lib/structured-data";

export function RouteStructuredData({ path }: { path: SeoPagePath }) {
  const breadcrumbData = buildBreadcrumbJsonLd(path);
  const serviceData = buildServiceJsonLd(path);
  const idBase = path.slice(1).replaceAll("/", "-") || "home";

  return (
    <>
      {breadcrumbData ? (
        <JsonLd data={breadcrumbData} id={`${idBase}-breadcrumbs-json-ld`} />
      ) : null}
      {serviceData ? (
        <JsonLd data={serviceData} id={`${idBase}-service-json-ld`} />
      ) : null}
    </>
  );
}
