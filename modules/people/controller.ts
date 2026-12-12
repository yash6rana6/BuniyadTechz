import { AppError } from "@/errors/AppError";
import { failure, success } from "@/errors/response";
import { assertSameOrigin, requireAdmin } from "@/modules/admin/auth";
import { peopleService } from "./service";
import { makeOfferLetter } from "./letter";
import { certificateNumber, makeCertificate } from "./certificate";

async function body(request: Request) {
  const text = await request.text();
  if (text.length > 20_000) throw AppError.badRequest("Request body is too large");
  return JSON.parse(text);
}
export async function listPeople() {
  try { await requireAdmin(); return success(await peopleService.list()); }
  catch (error) { return failure(error); }
}
export async function createPerson(request: Request) {
  try { assertSameOrigin(request); await requireAdmin(); return success(await peopleService.create(await body(request)), 201); }
  catch (error) { return failure(error); }
}
export async function getPerson(_request: Request, context: { params: Promise<{ id: string }> }) {
  try { await requireAdmin(); return success(await peopleService.get((await context.params).id)); }
  catch (error) { return failure(error); }
}
export async function updatePerson(request: Request, context: { params: Promise<{ id: string }> }) {
  try { assertSameOrigin(request); await requireAdmin(); return success(await peopleService.update((await context.params).id, await body(request))); }
  catch (error) { return failure(error); }
}
export async function downloadLetter(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    const record = await peopleService.get((await context.params).id);
    const pdf = await makeOfferLetter(record);
    return new Response(new Uint8Array(pdf), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${String(record.reference).replaceAll("/", "-")}-offer.pdf"`, "Cache-Control": "no-store" } });
  } catch (error) { return failure(error); }
}
export async function verifyPerson(_request: Request, context: { params: Promise<{ token: string }> }) {
  try { return success(await peopleService.verify((await context.params).token)); }
  catch (error) { return failure(error); }
}
export async function downloadCertificate(_request: Request, context: { params: Promise<{ token: string }> }) {
  try {
    const token = (await context.params).token;
    const record = await peopleService.certificate(token);
    const pdf = await makeCertificate(record, token);
    return new Response(new Uint8Array(pdf), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${certificateNumber(record.reference).replaceAll("/", "-")}-certificate.pdf"`, "Cache-Control": "no-store" } });
  } catch (error) { return failure(error); }
}
