import type { Metadata } from "next";
import AdminShell from "@/components/admin/layout/AdminShell";

export const metadata: Metadata = {
  title: "Jai Satyguru Jyotish Admin | Single-Astrologer Operations",
  description: "Operational dashboard for consultations, availability, users, and support",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminShell>{children}</AdminShell>;
}
