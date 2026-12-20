import {
  canServePortfolioPhoto,
  getWatermarkedPhoto,
  isValidPortfolioPhoto,
} from "@/lib/portfolioPhotos";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const { id, file } = await params;

  if (!isValidPortfolioPhoto(id, file)) {
    return new Response("Not found", { status: 404 });
  }

  if (!canServePortfolioPhoto(request)) {
    return new Response("Forbidden", {
      status: 403,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  try {
    const buffer = await getWatermarkedPhoto(id, file);
    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Disposition": "inline",
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
