/**
 * PLACEHOLDER SUBMISSION HANDLER: no data leaves the browser.
 *
 * Forms are validated on the client, then passed here. Until a real delivery channel is
 * configured, this handler deliberately does nothing and reports `not-configured`, and the UI
 * tells the visitor that nothing was sent. Do not change the UI message to "sent" before
 * this function really delivers the data.
 *
 * To connect it later:
 *   1. Create a Server Action or a Route Handler (e.g. src/app/api/forms/route.ts).
 *   2. Re-validate the payload server-side with the same schemas (src/lib/forms/schemas.ts).
 *   3. Deliver it (transactional email provider, CRM…) with credentials read from server-side
 *      environment variables only; never expose them with a NEXT_PUBLIC_ prefix.
 *   4. Add anti-spam protection and update the privacy notice (retention, controller).
 *   5. Return { status: 'sent' } and show a confirmation message.
 */
export type FormKind = 'contact' | 'assessment';

export type SubmitResult = { status: 'sent' } | { status: 'not-configured' } | { status: 'error' };

export async function submitForm(kind: FormKind, payload: Record<string, string>): Promise<SubmitResult> {
  void kind;
  void payload;
  // Short delay so the interface behaves like a real submission.
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { status: 'not-configured' };
}
