import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/data/site";
import { getAllProducts, getCollectionProducts, getProductBySlugOrId, getSalePrice } from "@/lib/catalog";
import { productPath } from "@/lib/product-path";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getAllProducts().flatMap((product) => [
    { id: product.slug },
    { id: String(product.id) },
  ]);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductBySlugOrId(id);
  if (!product) return { title: "Piece not found" };
  const image = product.images[0]?.url;
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: productPath(product) },
    openGraph: {
      title: product.name,
      description: product.description,
      url: productPath(product),
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductBySlugOrId(id);
  if (!product) notFound();
  if (id !== product.slug) redirect(productPath(product));

  const price = getSalePrice(product);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: product.images.map((image) => `${SITE.url}${image.url}`),
          sku: String(product.id),
          brand: { "@type": "Brand", name: SITE.name },
          offers: {
            "@type": "Offer",
            url: `${SITE.url}${productPath(product)}`,
            priceCurrency: "USD",
            price: price.toFixed(2),
            availability: product.available
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
        }}
      />
      <ProductDetail
        key={product.id}
        product={product}
        siblings={getCollectionProducts(product.category_slug)}
      />
    </>
  );
}
