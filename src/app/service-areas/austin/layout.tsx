import type { ReactNode } from "react";
import { RouteStructuredData } from "@/components/route-structured-data";

export default function AustinServiceAreaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {children}
      <RouteStructuredData path="/service-areas/austin" />
    </>
  );
}
