import { NextRequest, NextResponse } from "next/server";
import { validatedInquiry, REPLY_NOTICE_VERSION } from "@/data/inquiryForms";
import { getCheeryWhatsAppNumber } from "@/lib/whatsapp";

// Default Target Sheet ID as specified in requirements:
// Title: "CHEERYS Business Intake & Website Forms"
const DEFAULT_SHEET_ID = "1Zs8q1f_qZsQZqCsUiwdp3Kd2zoZyiD45Qx8gfkCzh1U";

/**
 * Health check handler exposing configuration status safely without leaking secrets.
 */
export async function GET() {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const sheetId = process.env.GOOGLE_SHEET_ID || DEFAULT_SHEET_ID;
  const phone = getCheeryWhatsAppNumber();

  return NextResponse.json({
    webhookConfigured: Boolean(webhookUrl && webhookUrl.trim().length > 0),
    sheetConfigured: Boolean(sheetId && sheetId.trim().length > 0),
    whatsappConfigured: Boolean(phone && phone.trim().length >= 10),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { formType, honeypot } = body ?? {};
    const fields = validatedInquiry(formType, body?.fields);
    if (honeypot || !fields || body.noticeVersion !== REPLY_NOTICE_VERSION) {
      return NextResponse.json(
        { error: "Check your details, remove links and confirm you’re an adult who agrees to a reply. Refresh the page if you have an older form." },
        { status: 400 }
      );
    }

    const sourcePath = "/" + formType;
    const fullName = fields.fullName;
    const whatsapp = fields.whatsapp;
    // 3. Generate unique submission ID: CW-<venture>-<timestamp>-<shortId>
    const timestamp = Date.now();
    const shortId = crypto.randomUUID().slice(0, 12).toUpperCase();
    const venturePrefix = String(formType).replace("cheerys-", "").replace("cheery-", "").toUpperCase();
    const submissionId = `CW-${venturePrefix}-${timestamp}-${shortId}`;

    const submissionTime = new Date().toISOString();

    // 4. Normalized lead format strictly conforming to Master Leads schema:
    // A Submission ID, B Submitted At, C Venture, D Inquiry Type, E Full Name, F WhatsApp,
    // G Email, H City, I Status, J Priority, K Preferred Contact, L Source Page,
    // M Summary, N Consent to Contact, O Assigned To, P Follow-up Date, Q Last Contacted, R Internal Notes
    const normalizedMasterLead = {
      submissionId,
      submittedAt: submissionTime,
      venture: formType,
      inquiryType: fields.commissionType || fields.artMedium || fields.trackInterest || fields.orderType || fields.category || "Inquiry",
      name: fullName,
      whatsapp,
      email: fields.email || "",
      city: fields.city || "",
      status: "New",
      priority: "Normal",
      preferredContact: "WhatsApp",
      sourcePath,
      // Use the existing Summary column so the recorded consent remains traceable
      // without adding a second copy of the adult's contact details.
      summary: [fields.adultRole, fields.commissionType || fields.artMedium || fields.trackInterest || fields.orderType,
        "Reply consent " + REPLY_NOTICE_VERSION].filter(Boolean).join(" · "),
      consent: true,
    };

    // 5. Check if webhook is configured
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    const sheetId = process.env.GOOGLE_SHEET_ID || DEFAULT_SHEET_ID;
    const sharedSecret = process.env.GOOGLE_SHEETS_SHARED_SECRET || "";

    const unconfirmed = () => NextResponse.json({
      success: false,
      configured: Boolean(webhookUrl),
      submissionId,
      message: "No delivery confirmation was received. Use WhatsApp to check with the studio before trying again.",
    });
    if (!webhookUrl) return unconfirmed();

    const ventureFields = {
      ...fields,
      consent: true,
      // The studio's existing spreadsheet uses fixed student and guardian columns.
      ...(formType === "anim-daddy" && {
        studentName: fields.adultRole === "Adult learner" ? fullName : "Adult contact only",
        parentGuardian: fields.adultRole === "Parent or legal guardian" ? fullName : "",
      }),
    };
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sheetId, sharedSecret, submissionId, submittedAt: submissionTime,
          formType, sourcePath, noticeVersion: REPLY_NOTICE_VERSION,
          masterLead: normalizedMasterLead, ventureFields,
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok || (await response.json()).success !== true) return unconfirmed();
      return NextResponse.json({
        success: true, configured: true, submissionId,
        message: "Your enquiry has reached the studio.",
      });
    } catch {
      return unconfirmed();
    }
  } catch {
    return NextResponse.json({ error: "Please check your enquiry." }, { status: 400 });
  }
}
