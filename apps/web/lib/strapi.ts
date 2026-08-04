import type { Page } from "@/lib/types";
import { strapi } from "@strapi/client";
import { draftMode } from "next/headers";
import qs from "qs";

export const STRAPI_API_URL = process.env.STRAPI_API_URL;

export const client = strapi({ baseURL: STRAPI_API_URL + "/api" });

// Based on https://github.com/strapi/LaunchPad/blob/main/next/lib/strapi/fetchContentType.ts
export async function query(
  contentType: string,
  params: Record<string, unknown> = {},
  options: { skipDraftMode?: boolean } = {}
) {
  let isEnabled = false;

  // Only call draftMode during request time, not build time
  if (!options.skipDraftMode) {
    try {
      const { isEnabled: draftEnabled } = await draftMode();
      isEnabled = draftEnabled;
    } catch (error) {
      // During build time or outside request scope, assume draft mode is disabled
      isEnabled = false;
    }
  }

  try {
    const queryParams = { ...params };

    if (isEnabled) {
      queryParams.status = "draft";
    }

    const url = new URL(`api/${contentType}`, STRAPI_API_URL);

    url.search = qs.stringify(queryParams, {
      encodeValuesOnly: true, // prettify URL
    });

    const res = await fetch(url, {
      next: {
        tags: [contentType],
        revalidate: false,
      },
      cache: isEnabled ? "no-cache" : "force-cache",
    });

    if (!res.ok) {
      console.error(
        `Failed to fetch data (url=${url.toString()}, status=${res.status})`
      );
      return { data: [] };
    }

    return res.json();
  } catch (error) {
    console.error("strapi/query", error);
  }
}

export async function getGlobalData() {
  const { data } = (await query("global", { populate: "*" })) ?? { data: [] };
  return data;
}

export async function getAllPages(): Promise<Page[]> {
  const { data } = (await query("pages", {}, { skipDraftMode: true })) ?? {
    data: [],
  };
  return data;
}

export async function getPageBySlug(slug: string): Promise<Page> {
  const { data } = await query("pages", {
    filters: { slug: { $eq: slug } },
    pLevel: 5, // we are using strapi-v5-plugin-populate-deep
  });

  return data?.[0];
}
