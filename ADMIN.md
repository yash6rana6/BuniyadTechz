# People and offer letters

The admin workspace is at `/admin`. Admin emails and salted scrypt password hashes live in MongoDB. There is no public signup route. At most two superadmin accounts can exist: protected primary slot 1 and replaceable slot 2. Both can manage admin access and people records; slot 1 cannot be deleted.

## Initial setup

1. Set `MONGODB_URI`, `ADMIN_EMAIL=vishalsingh.dev@outlook.com`, and a random `ADMIN_SESSION_SECRET` of at least 32 characters in `frontend/.env.local` and the Vercel project environment settings. The same session secret must be used across deployments.
2. Run `npm.cmd run admin:seed` with `ADMIN_INITIAL_PASSWORD` set for that command only. The seed command creates the admin only if the email does not already exist; it never resets an existing password. Do not put `ADMIN_INITIAL_PASSWORD` in `.env.local`, source control, or Vercel settings.
3. Sign in at `/admin`. The dashboard's **Change password** section requires the current password and signs out all existing sessions after a successful change.
   The **Superadmins** section creates or deletes the second account. Give the second person a temporary password privately; they can change it after signing in. The database's unique slot index enforces the two-account limit even if requests arrive together.
4. Offer-letter QR codes always point to `https://buniyadtechz.co.in/verify/<token>`. The apex domain currently redirects to `www`; the verification route must be deployed to the production Vercel project before issuing letters.

New people records start in **Offered** status. Change a record to **Active** only after the person joins, **Ended** after the last working day, or **Revoked** if withdrawn. A revoked verification page hides personal details. Public verification shows name, role, engagement type, offer date, joining date, planned end or last working day, department, workplace, and an optional public note. Compensation and responsibilities appear only on the admin PDF.

The PDF is generated on download, so no PDF file storage is needed. The supplied sample offer letter informed the fields and wording. Have your HR or legal reviewer check the final wording and signatory requirements before issuing real offers.

## Career introductions

The `/careers` page accepts internship and experienced introductions. It does not claim a vacancy is open. Submissions are stored in MongoDB and shown in the admin workspace under **Career introductions**, where an admin can mark them reviewed. The form asks for a portfolio link instead of uploading documents. No applicant account or public application list is created.
