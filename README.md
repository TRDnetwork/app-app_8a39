# Portfolio Pro

A clean personal portfolio site showcasing projects and contact information.

## Features

- **Hero Section**: Prominent display of name and role headline.
- **About Section**: Descriptive paragraph introducing the individual.
- **Project Showcase**: Three project cards with title, description, and image.
- **Contact Form**: Fully functional form with name, email, message fields, and spam protection (honeypot + rate limiting).
- **Responsive Design**: Mobile-first layout with adaptive grid (1 → 2 → 3 columns).
- **Visual Polish**: Subtle animations on scroll, hover lift effects on cards, focus glow on inputs, and pulse animation on submit button.
- **Serverless Backend**: Express.js server with Resend integration to deliver form submissions via email.

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS (via CDN), custom animations
- **Animation**: Framer Motion for scroll and hover effects
- **Backend**: Node.js + Express (Vercel serverless compatible)
- **Email Delivery**: Resend
- **Validation**: express-validator
- **Security**: Rate limiting (`express-rate-limit`), honeypot field
- **Deployment**: Vercel (frontend and serverless function)

## Folder Structure

```
/
├── index.html               # Main HTML file with Tailwind setup
├── package.json             # Project dependencies and scripts
├── server.js                # Express server for /api/contact endpoint
├── db/schema.sql            # Placeholder — no DB used
├── src/
│   ├── main.tsx             # React entry point
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── ProjectCard.tsx
│   │   └── ContactForm.tsx
│   └── App.tsx              # Main app component
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/app_8a39.git
cd app_8a39
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```env
RESEND_API_KEY=resend_your_api_key_here
PORT=3000
```

> 📌 Get your Resend API key from [resend.com](https://resend.com)

### 4. Run the development server

```bash
# Start frontend
npm run dev

# In another terminal, start backend
node server.js
```

Frontend will be available at `http://localhost:5173`  
Backend API at `http://localhost:3000`

### 5. Build for production

```bash
npm run build
```

## Usage

- **View Portfolio**: Open the site to see the hero, about, projects, and contact form.
- **Submit Message**: Fill out the contact form. On success, you’ll see a toast message.
- **Test Health Check**: Visit `http://localhost:3000/api/health` to verify backend is running.

## API Endpoints

| Method | Path           | Description                     |
|--------|----------------|---------------------------------|
| GET    | `/api/health`  | Health check endpoint           |
| POST   | `/api/contact` | Submit contact form (JSON body) |

### POST `/api/contact`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to connect!",
  "honeypot": "" // must be empty
}
```

**Success Response (200)**:
```json
{ "success": true }
```

**Error Responses**:
- `400`: Validation errors
- `429`: Rate limit exceeded
- `500`: Internal server error

### Example cURL Command

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "message": "Great work! Let's collaborate.",
    "honeypot": ""
  }'
```

## Deployment

Deployed on **Vercel**:

- Frontend: Vite build served via Vercel
- Serverless Function: `server.js` runs as `/api/contact` on Vercel Edge
- Environment Variables: Configured in Vercel project settings

Ensure `RESEND_API_KEY` is set in Vercel environment variables.

## Design System

- **Colors**:
  - Background: `#faf8f5` (beige)
  - Text: `#1a2e1a` (dark green)
  - Accent: `#e66000` (burnt orange)
- **Typography**:
  - Headings: **Fraunces**, medium weight, tight tracking
  - Body: **Satoshi**, line height 1.6
- **Layout**: Centered content, max-width 65ch, responsive grid
- **Interactions**:
  - Hover lift on project cards
  - Focus glow on inputs
  - Pulse animation on submit button

## Notes

- This is a **static site** with minimal backend logic only for form handling.
- No database is used; all content is hardcoded.
- Form spam protection includes:
  - Honeypot field
  - IP-based rate limiting (5 requests/15min)
- Monitoring: Use Vercel Analytics, Sentry, and PostHog for client-side tracking.

---