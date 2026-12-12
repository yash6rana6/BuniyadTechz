import { createEnquirySchema } from "./schema";
import { ContactRepository } from "./repository";

export class ContactService {
  constructor(private readonly repository = new ContactRepository()) {}

  async create(input: unknown) {
    const parsed = createEnquirySchema.parse(input);
    if (parsed.website) return { accepted: true };
    const saved = await this.repository.create({
      name: parsed.name,
      email: parsed.email,
      service: parsed.service,
      message: parsed.message,
    });
    return { accepted: true, ...saved };
  }
}

export const contactService = new ContactService();
