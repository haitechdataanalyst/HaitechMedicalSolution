import Link from "next/link";
import { notFound } from "next/navigation";
import { chipClass } from "@/components/catalog/listing";
import { getAllStaticPaths, resolvePathToEntity, getCategoryContents, getCategoryBreadcrumbs, getCategoryHeading, getProductPath, getCategoryPath } from "@/lib/catalog";
import { Product, Category } from "@/types";
import ProductPageView, { getProductMetadata } from "@/components/products/ProductPageView";
import { Breadcrumbs } from "@/components/ui";
import { CategoryPageClient } from "@/components/catalog/CategoryPageClient";
import { getDynamicMetadata, getMetadata } from "@/lib/metadata";
import { categoryMetaDescription } from "@/lib/product-seo";
import { ADMETEC_CATEGORY_SEO } from "@/lib/admetec-seo";
import AdmetecBrandBadge from "@/components/brand/AdmetecBrandBadge";
import { linkAdmetec } from "@/components/brand/AdmetecText";

interface PageProps {
    params: Promise<{ path: string[] }>;
}

export async function generateStaticParams() {
    try {
        const paths = await getAllStaticPaths();
        return paths.map((segments) => ({ path: segments }));
    } catch {
        // If backend is not running at build time, skip SSG — pages render on demand
        return [];
    }
}

/** A category that holds exactly one product renders that product, so it shares the product's canonical. */
async function getSingleProduct(category: Category): Promise<Product | null> {
    const contents = await getCategoryContents(category.id);
    return contents.type === "products" && contents.items.length === 1 ? (contents.items[0] as Product) : null;
}

/**
 * Where a card for a child category should link, always the final URL rather than one that redirects:
 * - a category holding exactly one product renders that product (and canonicalises to it), so the card links to
 *   the product's own URL;
 * - a category with a special page (frames, lights) and no products of its own redirects there (see layout.tsx),
 *   so the card links to that page directly.
 */
async function getChildLinkPath(category: Category): Promise<string> {
    const { type, items } = await getCategoryContents(category.id);
    if (type === "products" && items.length === 1) return getProductPath(items[0] as Product);
    if (category.specialPage && items.length === 0) return category.specialPage;
    return getCategoryPath(category);
}

/** The categories beside this one (same parent), as links, for the pills under the title. Empty when there is nothing to jump between. */
async function getSiblingPills(category: Category): Promise<{ id: number; name: string; path: string }[]> {
    if (category.parent === null) return [];
    const { type, items } = await getCategoryContents(category.parent);
    if (type !== "categories" || items.length < 2) return [];
    return Promise.all((items as Category[]).map(async (sibling) => ({ id: sibling.id, name: sibling.name, path: await getChildLinkPath(sibling) })));
}

export async function generateMetadata({ params }: PageProps) {
    const { path } = await params;
    const result = await resolvePathToEntity(path);

    if (!result) {
        return getMetadata("entityNotFound");
    }

    if (result.type === "product") {
        return getProductMetadata(result.entity as Product);
    }

    const category = result.entity as Category;
    const singleProduct = await getSingleProduct(category);
    if (singleProduct) {
        return getProductMetadata(singleProduct);
    }

    const canonical = category.specialPage ?? (await getCategoryPath(category));
    const { items } = await getCategoryContents(category.id);
    const firstPhoto = items.map((item) => ("children" in item ? item.image : item.defaultImage)).find(Boolean);
    const admetec = ADMETEC_CATEGORY_SEO[category.slug];
    return getDynamicMetadata(
        admetec?.title ?? (await getCategoryHeading(category)),
        admetec?.description ??
            categoryMetaDescription(
                category.name,
                category.description,
                items.map((item) => item.name)
            ),
        { path: canonical, image: category.image ?? firstPhoto }
    );
}

export default async function CategoryPage({ params }: PageProps) {
    const { path } = await params;
    const result = await resolvePathToEntity(path);

    if (!result) {
        notFound();
    }

    if (result.type === "product") {
        return <ProductPageView product={result.entity as Product} />;
    }

    const category = result.entity as Category;
    const [breadcrumbs, contents] = await Promise.all([getCategoryBreadcrumbs(category), getCategoryContents(category.id)]);

    // If the category has exactly one product, show product detail directly
    if (contents.type === "products" && contents.items.length === 1) {
        return <ProductPageView product={contents.items[0] as Product} />;
    }

    // Add paths to the initial items
    const initialItemsWithPaths =
        contents.type === "categories"
            ? await Promise.all((contents.items as Category[]).map(async (cat) => ({ ...cat, path: await getChildLinkPath(cat) })))
            : await Promise.all((contents.items as Product[]).map(async (prod) => ({ ...prod, path: await getProductPath(prod) })));

    // Quick-jump pills: the other categories next to this one. Only a page that lists products needs them; a page of categories already is the list.
    const siblings = contents.type === "products" ? await getSiblingPills(category) : [];

    return (
        <>
            <Breadcrumbs items={breadcrumbs} />

            <section className="min-h-screen bg-neutral-50/50">
                <div className="container py-4 md:py-8">
                    {/* Compact header: title, one line, quick-jump pills. The products start straight after it. */}
                    <div className="mb-4 md:mb-6">
                        <h1 className="text-[1.75rem] leading-[1.1] font-bold tracking-[-0.025em] text-neutral-900 sm:text-4xl">{await getCategoryHeading(category)}</h1>
                        {/* Admetec requires its logo, linked to admetec.com, under the heading of its category pages: the Admetec category and the ones inside it */}
                        {(await getCategoryPath(category)).split("/")[2] === "admetec" && <AdmetecBrandBadge size="category" className="mt-2" />}
                        {category.description && <p className="mt-2 line-clamp-1 max-w-2xl text-base leading-relaxed text-neutral-600 sm:line-clamp-2">{linkAdmetec(category.description)}</p>}
                        {siblings.length > 1 && (
                            <nav aria-label="Related categories" className="mt-3">
                                <ul className="-mx-[var(--container-padding)] flex [scrollbar-width:none] gap-2 overflow-x-auto px-[var(--container-padding)] pb-1 md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
                                    {siblings.map((sibling) => (
                                        <li key={sibling.id} className="shrink-0">
                                            <Link href={sibling.path} aria-current={sibling.id === category.id ? "page" : undefined} className={chipClass(sibling.id === category.id)}>
                                                {sibling.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}
                    </div>

                    <CategoryPageClient initialItems={initialItemsWithPaths} initialType={contents.type} />
                </div>
            </section>
        </>
    );
}
