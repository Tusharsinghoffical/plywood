import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import CategoryDetailClient from "@/components/CategoryDetailClient";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === resolvedParams.slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} | Wholesale Plywood Pune`,
    description: category.shortDescription,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === resolvedParams.slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) => p.categoryId === category.id);

  return (
    <CategoryDetailClient
      category={category}
      categoryProducts={categoryProducts}
    />
  );
}
