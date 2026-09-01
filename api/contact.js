import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // CORS setup
  const origin = req.headers.origin;
  if (origin === "https://sumankavibala.github.io" || (origin && origin.includes("localhost"))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }

  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;

    if (!smtpUser || !smtpPass) {
      return res.status(500).json({
        error: "Email credentials not configured. Please set SMTP_USER and SMTP_PASS in Vercel environment variables."
      });
    }

    // Configure Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });

    // Email options
    const mailOptions = {
      from: `"${name} (Portfolio Inquiry)" <${smtpUser}>`,
      to: 'sumankavibala@gmail.com',
      replyTo: email,
      subject: `🚀 Portfolio Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #070a12; color: #e2e8f0; border-radius: 10px;">
          <h2 style="color: #38bdf8; border-b: 1px solid #334155; padding-bottom: 10px;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #818cf8;">${email}</a></p>
          <div style="margin-top: 15px; background: #0f172a; padding: 15px; border-left: 4px solid #38bdf8; border-radius: 4px;">
            <h4 style="margin-top: 0; color: #94a3b8;">Message:</h4>
            <p style="white-space: pre-wrap; color: #f1f5f9;">${message}</p>
          </div>
          <hr style="border: 0; border-top: 1px solid #334155; margin-top: 20px;" />
          <p style="font-size: 11px; color: #64748b;">Sent via sumankavibala.github.io portfolio contact form</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: "Email sent successfully to sumankavibala@gmail.com" });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to send email." });
  }
}
