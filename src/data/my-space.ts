// Sub-sections of "my space" (03-DESIGN-SPEC.md). Order here is the order shown on the site.
export const mySpaceSectionSlugs = ['reflect', 'cinema', 'books', 'music', 'photography'] as const;

export type MySpaceSection = (typeof mySpaceSectionSlugs)[number];

export const mySpaceSections: { slug: MySpaceSection; label: string }[] = mySpaceSectionSlugs.map(
  (slug) => ({ slug, label: slug }),
);

export function mySpaceSectionHref(section: MySpaceSection): string {
  return `/my-space/${section}/`;
}
