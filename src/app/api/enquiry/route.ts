import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/data/business";

interface EnquiryPayload {
  fullName?: string;
  mobileNumber?: string;
  serviceRequired?: string;
  location?: string;
  description?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    const fullName = (body.fullName ?? "").trim();
    const mobileNumber = (body.mobileNumber ?? "").trim();
    const serviceRequired = (body.serviceRequired ?? "").trim();
    const location = (body.location ?? "").trim();
    const description = (body.description ?? "").trim();

    const digits = mobileNumber.replace(/\D/g, "");
    const validIndianMobile =
      digits.length === 10 || (digits.length === 12 && digits.startsWith("91"));

    if (
      fullName.length < 2 ||
      !validIndianMobile ||
      !serviceRequired ||
      location.length < 2 ||
      description.length < 10
    ) {
      return NextResponse.json(
        { error: "Please complete all required enquiry fields accurately." },
        { status: 400 }
      );
    }

    const referenceId = `BTC-${Date.now().toString().slice(-6)}`;
    const whatsappMessage = [
      `Hello Balaji Tree Cutting Services,`,
      `Enquiry Ref: ${referenceId}`,
      `Name: ${fullName}`,
      `Mobile: ${mobileNumber}`,
      `Service Required: ${serviceRequired}`,
      `Location in Hyderabad: ${location}`,
      `Requirement: ${description}`,
    ].join("\n");

    const whatsappUrl = BUSINESS_INFO.whatsappPrefillHref(whatsappMessage);

    let webhookDelivered = false;
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          fullName,
          mobileNumber,
          serviceRequired,
          location,
          description,
          submittedAt: new Date().toISOString(),
        }),
      });
      webhookDelivered = webhookResponse.ok;
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      whatsappUrl,
      webhookDelivered,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
