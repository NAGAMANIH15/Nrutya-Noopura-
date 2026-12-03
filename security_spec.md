# Security Specification — Nrutya Noopura Kala Shaale

## Data Invariants
1. **Admin Authority**: Only the bootstrapped Guru account (`nrutyanoopurakalashaale@gmail.com` with `email_verified == true`) or a document in `/admins/{uid}` may upload gallery photos, publish/edit textbooks, create/modify student enrollments, or view admission inquiries.
2. **No Self-Promotion**: A student creating `/studentProfiles/{uid}` must match an existing active `/enrollments/{enrollmentId}` whose `studentEmail` equals `request.auth.token.email`, and `level` must strictly equal `enrollment.assignedLevel`. Students cannot update their own `level` or `active` status.
3. **Level-Gated Textbook Content**: `/textbookContent/{bookId}` and `/textbookContent/{bookId}/chunks/{chunkId}` deny `get` to any student whose `/studentProfiles/{uid}.level` is strictly lower than the textbook's `level`, or whose `active` flag is `false`. `list` on `/textbookContent` and `chunks` is restricted exclusively to admins.
4. **PII Isolation**: `/enrollments` and `/admissionInquiries` contain student emails/contacts. Students may only `get` or `list` `/enrollments` matching `resource.data.studentEmail == request.auth.token.email`. `/admissionInquiries` is readable only by admins.
5. **Strict Schema & Bounds**: Every write validates required/allowed keys (`hasAll` + `hasOnly`), field types, string max lengths, and server-side `request.time` timestamps.

## Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unverified Admin Spoof**: `email: "nrutyanoopurakalashaale@gmail.com"`, `email_verified: false` attempting write to `/galleryPhotos/p1`.
2. **Self-Assigned Admin**: Non-admin authenticated student writing `/admins/{uid}`.
3. **Student Self-Promotion on Create**: Student assigned Level 2 in `/enrollments/e1` attempting to create `/studentProfiles/{uid}` with `level: 10`.
4. **Student Level Escalation on Update**: Student updating `/studentProfiles/{uid}` with `{ level: 12 }`.
5. **Cross-Level Textbook Read**: Level 2 student calling `getDoc` on `/textbookContent/book_level_8`.
6. **Cross-Level PDF Chunk Read**: Level 2 student calling `getDoc` on `/textbookContent/book_level_8/chunks/0`.
7. **Unauthorized Enrollment Enumeration**: Student A calling `list` on `/enrollments` without filtering to `studentEmail == request.auth.token.email`.
8. **Shadow Field Injection**: Admin or student creating `/studentProfiles/{uid}` with extra field `{ isAdmin: true }`.
9. **ID Poisoning**: Creating `/galleryPhotos/` with a 200-char ID or invalid characters (`../bad`).
10. **Payload Size Exhaustion**: Submitting `/admissionInquiries` with a 10,000-character `notes` field.
11. **Client Timestamp Forgery**: Creating `/galleryPhotos/p2` with a backdated `createdAt` not equal to `request.time`.
12. **PII Inquiry Scraping**: Non-admin authenticated user attempting `get` or `list` on `/admissionInquiries`.
