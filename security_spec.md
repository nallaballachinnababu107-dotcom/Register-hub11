# Security Specification — Register Hub Firestore Rules

## 1. Data Invariants
1. Only a verified admin (`email_verified == true` for `incometaxserviceshyd@gmail.com` or `nallaballachinnababu107@gmail.com`, or listed in `/admins/{uid}`) may create, update, or delete `/custom_posters/{posterId}` or `/festival_settings/{settingId}`.
2. Public visitors may only read `/custom_posters/{posterId}` documents where `enabled == true` (drafts/paused posters are strictly restricted to verified admins).
3. All document IDs (`posterId`, `settingId`, `enquiryId`, `applicationDocId`, `applicationId`, `uid`) must satisfy `isValidId()` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
4. Uploaded poster images (`imageUrl`) are capped at `350000` characters, and preset posters (`imageSource == 'preset'`) must keep `imageUrl == ''`.
5. `createdAt` and `createdByUid` are immutable on updates; `createdAt` / `updatedAt` must equal `request.time`.
6. Customer PII in `/enquiries` and `/applications` is write-only for public visitors and readable/modifiable only by verified admins. Public status tracking uses `/application_status/{applicationId}` with no email or mobile number and disallows `list` queries.
7. `/admins/{uid}` is strictly read-only to self or existing admins and cannot be written from any client SDK.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Poster Create**: Anonymous visitor writes `/custom_posters/evil-1` -> DENIED.
2. **Non-Admin Signed-In Create**: Random Google user writes `/custom_posters/evil-2` -> DENIED.
3. **Spoofed Unverified Admin Email**: Auth token has `email: "incometaxserviceshyd@gmail.com"`, `email_verified: false` -> DENIED.
4. **Shadow Field Injection on Poster**: Admin creates poster with extra field `isSuperBanner: true` -> DENIED (`hasOnly`).
5. **Oversized Image Bomb**: Admin uploads `imageUrl` of length 600,000 -> DENIED (`size() <= 350000`).
6. **Preset With Arbitrary URL**: Admin creates poster with `imageSource: "preset"`, `imageUrl: "javascript:alert(1)"` -> DENIED.
7. **Forged Timestamp**: Admin creates poster with `createdAt: "2020-01-01"` instead of `request.time` -> DENIED.
8. **Immutable Owner Tamper**: Admin updates `createdByUid` or `createdAt` on existing poster -> DENIED.
9. **Public Draft Poster Read**: Unauthenticated visitor lists all `/custom_posters` without `where('enabled', '==', true)` -> DENIED.
10. **PII Scrape Attempt**: Unauthenticated visitor lists `/enquiries` or `/applications` -> DENIED.
11. **Application Status Enumeration**: Unauthenticated visitor lists `/application_status` -> DENIED (`allow list: if isAdmin()`).
12. **Self-Promotion to Admin**: Signed-in user writes `/admins/<their-uid>` -> DENIED.
