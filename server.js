import { createRequire } from "module";
const require = createRequire(import.meta.url);
const express = require("express");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");
const Resend = require("resend");
const { body, validationResult } = require("express-validator");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const resend = new Resend(process.env.RESEND_API_KEY);

// Middleware
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: { error: "Too many requests from this IP, please try again later." },
});

// In-memory request deduplication (lightweight spam guard)
const recentRequests = new Set();
const REQUEST_TTL = 1000 * 60 * 5; // 5 minutes

const deduplicateRequest = (req, res, next) => {
  const key = `${req.ip}:${req.body.email}:${req.body.message.slice(0, 50)}`;
  if (recentRequests.has(key)) {
    return res.status(429).json({ error: "Duplicate request detected" });
  }
  recentRequests.add(key);
  setTimeout(() => recentRequests.delete(key), REQUEST_TTL);
  next();
};

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// Serve static assets with cache headers
app.use(express.static('dist', {
  maxAge: '1y',
  etag: true
}));

// Contact form endpoint with rate limiting and validation
app.post(
  "/api/contact",
  limiter,
  deduplicateRequest, // PERF: Add deduplication to reduce spam load
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email")
      .isEmail()
      .normalizeEmail()
      .withMessage("A valid email is required"),
    body("message").trim().notEmpty().withMessage("Message cannot be empty"),
    body("honeypot").optional().isEmpty().withMessage("Spam detected"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, message } = req.body;

      const emailBody = `
        <h2>New Contact Form Submission</h2>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
        </ul>
        <p><strong>Message:</strong><br>${message}</p>
      `;

      const emailResponse = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: "hello@yoursite.com",
        subject: `New message from ${name}`,
        html: emailBody,
      });

      if (emailResponse.error) {
        console.error("Email send error:", emailResponse.error);
        return res.status(500).json({ error: "Failed to send email" });
      }

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("Server error:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  }
);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
---