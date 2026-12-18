import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  christmasFaqItems,
  christmasProductConfig,
  productAssetsManifest,
} from "@/config/christmas-product";
import {
  ChristmasLandingView,
  type DetectedPreviewAsset,
} from "./ChristmasLandingView";

const pageUrl = `${siteConfig.url}${christmasProductConfig.slug}`;

export const metadata: Metadata = {
  title: {
    absolute: christmasProductConfig.seo.title,
  },
  description: christmasProductConfig.seo.description,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: christmasProductConfig.seo.title,
    description: christmasProductConfig.seo.description,
    siteName: christmasProductConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: christmasProductConfig.seo.title,
    description: christmasProductConfig.seo.description,
  },
};

function resolveExistingAsset(
  preferredFilename: string
): string | null {
  const stem = preferredFilename.replace(/\.[^.]+$/, "");
  const extensions = [".png", ".jpg", ".jpeg", ".webp"];
  for (const ext of extensions) {
    const candidate = `${stem}${ext}`;
    const fullPath = path.join(
      /*turbopackIgnore: true*/ process.cwd(),
      "public",
      "products",
      "christmas",
      candidate
    );
    if (fs.existsSync(/*turbopackIgnore: true*/ fullPath)) {
      return `${productAssetsManifest.basePublicPath}/${candidate}`;
    }
  }
  return null;
}

function getChristmasProductAssets(): {
  coverSrc: string | null;
  previews: DetectedPreviewAsset[];
} {
  const coverSrc = resolveExistingAsset(productAssetsManifest.coverFilename);

  const previews: DetectedPreviewAsset[] = [];
  for (const item of productAssetsManifest.previews) {
    const foundSrc = resolveExistingAsset(item.filename);
    if (foundSrc) {
      previews.push({
        src: foundSrc,
        title: item.title,
        category: item.category,
        description: item.description,
        formatTag: item.formatTag,
      });
    }
  }

  return { coverSrc, previews };
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: christmasProductConfig.name,
      description: christmasProductConfig.seo.description,
      url: pageUrl,
      offers: {
        "@type": "Offer",
        price: "5.00",
        priceCurrency: christmasProductConfig.currency,
        availability: "https://schema.org/InStock",
        url: pageUrl,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: christmasFaqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function ChristmasPartyGamesPage() {
  const { coverSrc, previews } = getChristmasProductAssets();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ChristmasLandingView coverSrc={coverSrc} previews={previews} />
    </>
  );
}
