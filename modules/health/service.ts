import { HealthRepository } from "./repository";

export class HealthService {
  constructor(private readonly repository = new HealthRepository()) {}
  status() {
    const database = this.repository.isDatabaseReady()
      ? "connected"
      : "disconnected";
    return { status: database === "connected" ? "ok" : "degraded", database };
  }
}

export const healthService = new HealthService();
