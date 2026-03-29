import type { MDXComponents } from "mdx/types";
import { mdxComponents } from "@/lib/mdx-components";

export function useMDXComponents(): MDXComponents {
  return mdxComponents;
}
