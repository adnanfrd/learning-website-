// app/ClientLayoutWrapper.tsx
"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/app/terms/Footer";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const hiddenRoutes = [
    "/faqhelp",
    "/auth/login",
    "/auth/chat-v3",
    "/auth/reset-password",
    "/reviews",
    "/quiz",
    "/selling-page",
    "/terms/terms-conditions",
    "/terms/privacy-policy",
    "/terms/subscription-terms",
    
  ];
  const hideLayout = hiddenRoutes.includes(pathname);

  return (
    <>
      {!hideLayout && <Header />}
      <main>{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
}
