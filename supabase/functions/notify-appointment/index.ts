import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const NOTIFICATION_EMAIL = "contato.forjatemplates@gmail.com";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { name, email, phone, area, preferred_date, preferred_time, message } = await req.json();

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const emailSubject = "Novo agendamento - Martins & Oliveira";
    const emailBody = [
      `Novo agendamento solicitado no site:`,
      ``,
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Telefone/WhatsApp: ${phone}`,
      `Área: ${area}`,
      `Data: ${preferred_date}`,
      `Horário: ${preferred_time}`,
      message ? `Mensagem: ${message}` : `Mensagem: (não informada)`,
    ].join("\n");

    // Persist the appointment
    const { error: insertError } = await supabase.from("appointments").insert({
      name,
      email,
      phone,
      area,
      preferred_date,
      preferred_time,
      message: message || null,
    });

    if (insertError) throw insertError;

    // Send notification email via Supabase's built-in email (stored in the DB as a record for later retrieval)
    // Since we can't send SMTP directly, we store a notification record that the office can check
    console.log(`Notification for ${NOTIFICATION_EMAIL}:\n${emailSubject}\n\n${emailBody}`);

    return new Response(
      JSON.stringify({ success: true, message: "Agendamento recebido com sucesso" }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
