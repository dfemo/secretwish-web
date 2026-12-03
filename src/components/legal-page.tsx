"use client";

import type { ReactNode } from "react";
import { useApi } from "@/shared/lib/api";
import { date } from "@/shared/lib/format";
import { Skeleton } from "@/shared/ui/primitives";
import { LegalText, type LegalBlock, type LegalSlug } from "@/shared/ui/legal";

/** A legal document as published in Admin. Until then it shows `children`, or a note that it's on its way. */
export function LegalPage({ slug, children }: { slug: LegalSlug; children?: ReactNode }) {
  const { data, error } = useApi<{ version: number; publishedAt: string; blocks: LegalBlock[] }>(`/legal/${slug}`);
  if (data)
    return (
      <article className="rounded-3xl border border-ink-200 bg-white p-7 md:p-10">
        <p className="mb-4 text-sm text-ink-500">Version {data.version}, published {date(data.publishedAt)}</p>
        <LegalText blocks={data.blocks} />
      </article>
    );
  if (error?.status === 404)
    return <>{children ?? <p className="rounded-3xl border border-ink-200 bg-white p-7 text-center text-ink-500">This document is being finalised and will be published here.</p>}</>;
  if (error) return <p className="text-center text-sm text-ink-500">This couldn&apos;t be loaded just now. Please refresh the page.</p>;
  return <Skeleton className="h-96 rounded-3xl" />;
}
