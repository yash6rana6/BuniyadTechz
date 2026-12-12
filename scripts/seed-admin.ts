import nextEnv from "@next/env";
import { adminRepository } from "../modules/admin/repository";
import { hashPassword } from "../modules/admin/password";
import { getAdminEnv } from "../config/env";
import mongoose from "mongoose";

nextEnv.loadEnvConfig(process.cwd());
getAdminEnv();
const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase();
if (!ADMIN_EMAIL || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ADMIN_EMAIL)) throw new Error("Set ADMIN_EMAIL for the primary admin seed");
const password = process.env.ADMIN_INITIAL_PASSWORD;
if (!password || password.length < 12 || password.length > 200) {
  throw new Error("Set ADMIN_INITIAL_PASSWORD to a temporary password of 12 to 200 characters for this command only");
}
try {
  if (await adminRepository.byEmail(ADMIN_EMAIL)) {
    await adminRepository.migrateOwner(ADMIN_EMAIL);
    console.log(`Primary admin ${ADMIN_EMAIL} exists; role and slot are up to date; password unchanged.`);
  } else {
    await adminRepository.create(ADMIN_EMAIL, hashPassword(password), "owner", 1);
    console.log(`Primary admin ${ADMIN_EMAIL} created in MongoDB.`);
  }
} finally {
  await mongoose.disconnect();
}
