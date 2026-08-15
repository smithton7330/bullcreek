import type { ReactNode } from "react";
import { RouteStructuredData } from "@/components/route-structured-data";

export default function ResidentialPoolCareLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {children}
      <RouteStructuredData path="/residential-pool-care" />
    </>
  );
}
