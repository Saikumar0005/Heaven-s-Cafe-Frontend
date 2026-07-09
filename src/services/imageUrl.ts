import { createImageUrlBuilder as imageUrlBuilder } from "@sanity/image-url";
import { sanityClient } from "./sanityClient";

type SanityImageSource = Parameters<ReturnType<typeof imageUrlBuilder>["image"]>[0];

const builder = imageUrlBuilder(sanityClient);

export const urlFor = (source: SanityImageSource) => builder.image(source);

/**
 * Universal image resolver — accepts a plain URL string OR any Sanity image
 * asset reference and returns a usable <img src>. Optional width/height/quality
 * hints are forwarded to the Sanity CDN transform pipeline.
 */
export function img(
  source: unknown,
  opts: { w?: number; h?: number; q?: number; fit?: "crop" | "clip" | "fill" } = {},
): string {
  if (!source) return "";
  if (typeof source === "string") return source;
  try {
    let b = urlFor(source as SanityImageSource).auto("format");
    if (opts.w) b = b.width(opts.w);
    if (opts.h) b = b.height(opts.h);
    if (opts.q) b = b.quality(opts.q);
    if (opts.fit) b = b.fit(opts.fit);
    return b.url();
  } catch {
    return "";
  }
}
