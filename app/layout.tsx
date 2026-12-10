import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOP CHOICE THAILAND | เลือกสิ่งที่ใช่ ในแบบที่ดีที่สุด",
  description: "ค้นพบสินค้าแนะนำ จัดอันดับสินค้า และเปรียบเทียบตัวเลือกยอดนิยมในประเทศไทย",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}