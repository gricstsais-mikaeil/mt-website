import type { Metadata } from "next";
import MarketplaceHome from "../components/marketplace/MarketplaceHome";

export const metadata: Metadata = {
  title: "MT Marketplace | Better Connections",
  description:
    "خدمات و متخصص‌های مناسب رو پیدا کن، گزینه‌ها رو مقایسه کن و با MT ارتباط بهتری بساز.",
};

export default function MarketplacePreviewPage() {
  return <MarketplaceHome />;
}
