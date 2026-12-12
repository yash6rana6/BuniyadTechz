import { isDatabaseReady } from "../../config/database";

export class HealthRepository {
  isDatabaseReady() {
    return isDatabaseReady();
  }
}
