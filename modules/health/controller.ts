import { healthService } from "./service";
import { success } from "../../errors/response";

export function getHealth() {
  return success(healthService.status());
}
