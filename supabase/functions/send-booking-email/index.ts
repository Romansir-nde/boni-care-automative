import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface BookingRequest {
  name: string;
  email: string;
  phone: string;
  service: string;
  vehicle: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, service, vehicle, message }: BookingRequest = await req.json();

    console.log("Received booking request:", { name, email, phone, service, vehicle });

    // Validate API key and give helpful error if missing
    if (!RESEND_API_KEY) {
      const msg = "Missing RESEND_API_KEY environment variable. Set your Resend API key in the Supabase Functions secrets (or Deno environment) as 'RESEND_API_KEY'. For local testing create a .env or configure your function environment. Visit https://resend.com/docs for details.";
      console.error(msg);
      return new Response(
        JSON.stringify({ error: msg }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Note: Until domain is verified at resend.com/domains, emails can only be sent to the account owner
    const ownerEmails = ["bonicare520@gmail.com"];

    const ownerEmailContent = `
      <h1>New Service Booking Request</h1>
      <h2>Customer Details:</h2>
      <ul>
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Phone:</strong> ${phone}</li>
      </ul>
      <h2>Service Details:</h2>
      <ul>
        <li><strong>Service Requested:</strong> ${service}</li>
        <li><strong>Vehicle:</strong> ${vehicle}</li>
      </ul>
      <h2>Additional Message:</h2>
      <p>${message || "No additional message provided."}</p>
      <hr>
      <p><em>This booking was submitted through the Boni Care website.</em></p>
    `;

    // Send email to owners
    let ownerEmailResponse: Response;
    try {
      ownerEmailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Boni Care <onboarding@resend.dev>",
          to: ownerEmails,
          subject: `New Booking Request: ${service} - ${name}`,
          html: ownerEmailContent,
        }),
      });
    } catch (err) {
      console.error("Network error while sending owner email:", err);
      return new Response(JSON.stringify({ error: "Network error sending email. Check function logs." }), { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    if (!ownerEmailResponse.ok) {
      const errorData = await ownerEmailResponse.text();
      console.error("Failed to send owner email:", errorData);
      return new Response(JSON.stringify({ error: `Failed to send owner email: ${errorData}` }), { status: ownerEmailResponse.status || 500, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    console.log("Owner email sent successfully");

    // Confirmation email to customer
    const customerEmailContent = `
      <h1>Thank you for your booking request, ${name}!</h1>
      <p>We have received your service request at <strong>Boni Care</strong> and will get back to you shortly.</p>
      <h2>Your Request Details:</h2>
      <ul>
        <li><strong>Service:</strong> ${service}</li>
        <li><strong>Vehicle:</strong> ${vehicle}</li>
      </ul>
      <p>We will contact you at <strong>${phone}</strong> or <strong>${email}</strong> to confirm your appointment.</p>
      <hr>
      <h3>Contact Us:</h3>
      <ul>
        <li>Phone: 0769796069</li>
        <li>Email: Bonicareba@gmail.com</li>
        <li>Location: Kisii County, Kenya 40200</li>
      </ul>
      <p>Thank you for choosing Boni Care!</p>
    `;

    // Note: Customer confirmation emails are skipped until domain is verified at resend.com/domains
    // Once verified, uncomment the code below and update the 'from' address to use your verified domain
    console.log("Customer confirmation email skipped (domain not verified)");

    return new Response(
      JSON.stringify({ success: true }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-booking-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
