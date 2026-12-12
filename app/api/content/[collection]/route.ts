import { listContent } from "@/modules/content/controller";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ collection: string }> },
) {
  return listContent(request, (await params).collection);
}
