import type { Metadata } from "next";
import { FaqList } from "@/components/faq/FaqList";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <div className="prose-bd">
      <h1>Frequently Asked Questions</h1>
      <FaqList />
    </div>
  );
}
