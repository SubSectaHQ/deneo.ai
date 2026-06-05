# DENEO.AI Admin System — Entity Access Control Configuration

**Status:** CLIENT-SIDE PROTECTION COMPLETE | SERVER-SIDE ACL CONFIGURATION REQUIRED

---

## CRITICAL REQUIREMENT

Client-side route protection (AdminProtectedRoute) is now in place, but **is not sufficient alone**.

Base44 Entity-Level Access Control Lists (ACLs) MUST be manually configured in the Base44 Dashboard before production use.

Without server-side ACL configuration, any API call made outside the app (via cURL, Postman, or third-party integrations) can bypass the app's route protection and directly modify sensitive data.

---

## CURRENT PROTECTION LEVEL

### ✅ Client-Side Route Protection
- `/admin/*` routes require `role === 'admin'` verification via `base44.auth.me()`
- Non-admin users are redirected to `/` home page
- Loading state prevents unauthorized UI access during auth check
- Invalid sessions are caught and handled gracefully

### ❌ SERVER-SIDE ENTITY ACL
- **NOT YET CONFIGURED** — This is the critical missing piece
- Any user with valid auth token can call entity APIs directly
- Public users might create Inquiry records via the contact form, but nothing prevents API access to Client or Invoice entities
- Admin-only entities have no server-side enforcement

---

## REQUIRED MANUAL ACL CONFIGURATION

### In Base44 Dashboard / Entity Settings:

#### **CLIENT ENTITY**
```
Read: Admin only
Write: Admin only
Create: Admin only
Delete: Admin only
```

**Rationale:** Client records are internal business data. No user type should have direct access.

---

#### **INVOICE ENTITY**
```
Read: Admin only
Write: Admin only
Create: Admin only
Delete: Admin only
```

**Rationale:** Financial records must never be publicly accessible or modifiable.

---

#### **INQUIRY ENTITY**
```
Create: All authenticated users (public via contact form)
Read: Admin only
Write: Admin only
Update: Admin only
Delete: Admin only
```

**Special Rules for Create:**
- Public users (via contact form) can ONLY set: `name`, `email`, `organisation`, `projectType`, `brief`
- Public users CANNOT set: `status`, `notes`, or any internal admin fields
- New inquiries must ALWAYS initialize with `status = 'new'`
- Stripe webhooks or backend functions (if added) need separate permissions

**Validation:** The contact form validates this on the client side (see `PremiumContactForm.jsx`), but the server must enforce it.

---

#### **SITEANALYTICS ENTITY**
```
Create: All public users (via sanitized tracking function)
Read: Admin only
Update: Never (read-only after creation)
Delete: Admin only (for cleanup only)
```

**Special Rules for Create:**
- Only allow: `eventType`, `page`, `referrer`, `timestamp`, `metadata`
- Metadata must be whitelist-only (see `lib/analytics.js` sanitizeMetadata)
- No arbitrary object properties
- No PII or private data without explicit approval

**Validation:** The `trackEvent()` function in `lib/analytics.js` validates this, but server enforcement is required.

---

### WHO CAN ACCESS EACH ENTITY

| Entity | Admin | Regular User | Public User |
|--------|-------|-------------|------------|
| **Client** | RWD | None | None |
| **Invoice** | RWD | None | None |
| **Inquiry** | RWD | Create (via form) | Create (via form) |
| **SiteAnalytics** | R | Create (via tracking) | Create (via tracking) |

---

## VERIFICATION CHECKLIST

Before deploying to production, verify:

- [ ] Base44 Dashboard shows Client entity with Admin-only RWD
- [ ] Base44 Dashboard shows Invoice entity with Admin-only RWD
- [ ] Base44 Dashboard shows Inquiry entity with Create for public, Admin RWD
- [ ] Base44 Dashboard shows SiteAnalytics entity with Create for public, Admin R
- [ ] Admin user can log in to `/admin` and see all data
- [ ] Non-admin user trying `/admin` is redirected to `/`
- [ ] Contact form creates Inquiry with `status = 'new'` (verify in admin)
- [ ] Contact form does NOT allow status/notes injection (try in DevTools)
- [ ] Analytics events are created when visiting pages (check SiteAnalytics table)
- [ ] Analytics events do NOT contain arbitrary metadata (check records)
- [ ] Direct API call to Client entity from Postman fails (unauthorized)
- [ ] Direct API call to Invoice entity from Postman fails (unauthorized)

---

## IF BASE44 ACL IS NOT YET AVAILABLE

If the Base44 platform does not support entity-level ACL configuration via the Dashboard, request:

1. **Entity-level RLS (Row-Level Security)** based on user role
2. **Field-level validation** to prevent `status` injection on public Inquiry creates
3. **Event-level hooks** to validate analytics metadata before write

As a temporary workaround (not suitable for production):
- Implement backend functions that act as validation gatekeepers
- All entity writes must go through a backend function, not direct SDK calls
- Backend functions verify user role and data integrity

---

## CURRENT CODE SAFETY LEVEL

### ✅ Client-Side Validation
- PremiumContactForm validates: name, email, projectType, brief (required)
- PremiumContactForm forces status = 'new' and omits admin fields
- lib/analytics.js validates event types, pages, metadata
- AdminProtectedRoute blocks non-admin users from /admin routes

### ❌ Server-Side Validation
- No backend functions validate entity writes
- No ACL enforced on entity operations
- Direct SDK calls can be made via browser console
- External tools (Postman) can call base44 API if auth token is known

---

## ADMIN SECURITY WARNING

An admin-only warning banner is shown inside `/admin`:

```
"Server-side entity permissions must be verified before production use."
```

This banner:
- Only appears in `/admin` routes
- Is non-dismissible (reminder)
- Uses a warning yellow tone
- Includes a check-mark once ACLs are confirmed

---

## ACTION ITEMS

1. **Immediate:** Log in to Base44 Dashboard
2. **Open:** Entity Settings for each entity (Client, Invoice, Inquiry, SiteAnalytics)
3. **Set ACL Rules:** Follow the matrix above for each entity
4. **Test:** Run the verification checklist above
5. **Confirm:** Add a note to this file with date and user who verified ACLs
6. **Deploy:** Once all items checked, production deployment is safe

---

## CONFIRMED ACL SETUP

Date: _______________
Verified by: _______________
Base44 Account: _______________

- [ ] Client entity ACL configured
- [ ] Invoice entity ACL configured
- [ ] Inquiry entity ACL configured
- [ ] SiteAnalytics entity ACL configured
- [ ] All verification tests passed
- [ ] Admin banner appears in /admin
- [ ] Production sign-off complete

---

## TECHNICAL NOTES

### Why Client-Side Protection Alone Isn't Enough

1. **Token Leakage**: If a user's auth token is exposed, anyone can call entity APIs
2. **Direct API Calls**: Browser DevTools or cURL can make API requests to base44 SDK
3. **Third-Party Tools**: Zapier, n8n, or other integrations might access entity APIs
4. **Mobile Clients**: Native apps using the same SDK would bypass app route protection

### Why This Design Is Correct

- **Defense in Depth**: Client-side + Server-side protection layers
- **User Experience**: Client-side prevents accidental access (faster feedback)
- **Security**: Server-side prevents intentional attacks (cryptographic enforcement)
- **Separation of Concerns**: App UI logic ≠ Data security logic

---

**Status Summary:** ✅ Client-side hardened | ⚠️ Server-side pending

**Production Sign-Off:** Only after server-side ACL is confirmed
