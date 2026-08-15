import { serializeJsonLd, type JsonLdNode } from "@/lib/structured-data";

export function JsonLd({ data, id }: { data: JsonLdNode; id: string }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
