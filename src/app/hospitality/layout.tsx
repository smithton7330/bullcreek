import type { ReactNode } from "react";
import { RouteStructuredData } from "@/components/route-structured-data";

export default function HospitalityLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <RouteStructuredData path="/hospitality" />
    </>
  );
}
