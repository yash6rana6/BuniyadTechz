import { contentService } from "./service";
import { success, failure } from "../../errors/response";

export async function listContent(request: Request, collection: string) {
  try {
    const params = Object.fromEntries(new URL(request.url).searchParams);
    return success(await contentService.list(collection, params));
  } catch (error) {
    return failure(error);
  }
}

export async function getContent(collection: string, slug: string) {
  try {
    return success(await contentService.get(collection, slug));
  } catch (error) {
    return failure(error);
  }
}
