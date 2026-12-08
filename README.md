# 🇮🇳 JanaSeva AI – Andhra Pradesh Government Services Assistant

**JanaSeva AI** is a citizen-focused digital assistance platform designed to help people understand government services, certificates, welfare schemes, and application procedures in Andhra Pradesh.

The platform provides a simple, accessible, and mobile-friendly interface with multilingual support and an AI-powered virtual assistant named **Budugu**.

> Making government services easier to understand and access.

---

## 📌 Table of Contents

1. Project Overview
2. Key Features
3. Technology Stack
4. Project Structure
5. Prerequisites
6. Installation
7. Environment Configuration
8. Running the Project
9. Budugu AI Integration
10. Supabase Database
11. Language Support
12. Build for Production
13. Troubleshooting
14. Security Guidelines
15. Future Improvements
16. Disclaimer
17. License

---

## 1. Project Overview

JanaSeva AI aims to simplify access to government service information for citizens.

Many people face difficulties understanding government schemes, eligibility requirements, required documents, and application procedures.

JanaSeva provides a centralized platform where users can explore service information and receive guidance through an AI-powered assistant.

### Project Goals

- Make government services easier to understand.
- Provide information in Telugu and English.
- Help citizens discover government welfare schemes.
- Simplify certificate and service application guidance.
- Provide an AI-powered conversational assistant.
- Improve access through a responsive, mobile-friendly interface.

---

## 2. Key Features

### 🏠 Home Page
- Government service information.
- Featured government representatives.
- Popular services.
- Easy navigation.
- Responsive design.

### 📋 Government Services
- Browse available services.
- Explore service information.
- Understand application procedures.
- Find relevant document requirements.

### 🏛️ Government Schemes
- Browse available welfare schemes.
- View scheme descriptions.
- Explore eligibility requirements.
- Review required documents.
- Access official scheme websites.

### 🤖 Budugu AI Assistant
Budugu is the virtual assistant integrated into JanaSeva.

Features:
- AI-powered conversations.
- Telugu language responses.
- English language responses.
- Telugu-English mixed conversations.
- Government service guidance.
- Government scheme information.
- Friendly conversational experience.

**AI Provider:** Google Gemini API.

### 🌐 Multilingual Support
- Telugu
- English

### 👤 User Authentication
- User login.
- User profile integration.
- Authentication through the configured Supabase integration.

### 📱 Responsive Interface
- Desktop support.
- Tablet support.
- Mobile-friendly navigation.
- Accessible layouts.

---

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI |
| TypeScript | Type-safe development |
| TanStack Start | Application framework |
| Vite | Development and build tooling |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Supabase | Database and authentication integration |
| Google Gemini AI | AI chatbot |
| Bun | Package management and runtime |
| Git & GitHub | Version control |

---

## 4. Project Structure

```text
JanaSeva/
│
├── public/
│   ├── janaseva-logo.png
│   ├── tricolor-background.png
│   ├── prime_minister_portrait.jpg
│   └── ap_chief_minister_portrait.jpg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── SiteHeader.tsx
│   │   ├── LangToggle.tsx
│   │   └── ui/
│   │
│   ├── hooks/
│   │   └── use-auth.ts
│   │
│   ├── integrations/
│   │   └── supabase/
│   │
│   ├── lib/
│   │   ├── budugu.server.ts
│   │   ├── budugu.functions.ts
│   │   ├── schemes-db.server.ts
│   │   ├── services.ts
│   │   └── lang.tsx
│   │
│   ├── routes/
│   │   ├── __root.tsx
│   │   └── index.tsx
│   │
│   ├── styles.css
│   └── server.ts
│
├── .env
├── .gitignore
├── package.json
├── bun.lock
├── tsconfig.json
├── vite.config.ts
└── README.md
```

*Note: This is the main project structure. Additional route and component files may exist in the actual project.*

---

## 5. Prerequisites

Install the following software before starting development.

- Node.js
- Bun
- Visual Studio Code
- Git
- Supabase account
- Google AI Studio account

### Verify installations

```powershell
node --version
```

```powershell
git --version
```

```powershell
bun --version
```

---

## 6. Installation

### Step 1: Clone the Repository

```powershell
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project

```powershell
cd JanaSeva
```

### Step 3: Install Dependencies

```powershell
bun install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root.

Add the required configuration:

```env
SUPABASE_PROJECT_ID=your_supabase_project_id

SUPABASE_URL=https://your_project_id.supabase.co

VITE_SUPABASE_PROJECT_ID=your_supabase_project_id

VITE_SUPABASE_URL=https://your_project_id.supabase.co

SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

GEMINI_API_KEY=your_google_gemini_api_key
```

Replace the example values with your actual credentials.

**Important:** Check the Supabase client files for any additional environment variables required by your current project version.

Never upload `.env` to GitHub.

---

## 7. Running the Project

Start the development server:

```powershell
bun run dev
```

Open the application:

```text
http://localhost:8080/
```

If port 8080 is already occupied, Vite may automatically select another port, such as 8081.

Use the Local URL displayed in your terminal.

---

## 8. Budugu AI Integration

Budugu is the AI-powered assistant of JanaSeva.

### AI Technology

- Google Gemini API
- `@google/genai` SDK
- Server-side API integration
- Context-based government service guidance

### Configuration

The API integration is maintained in:

```text
src/lib/budugu.server.ts
```

The server reads the API key using:

```typescript
process.env.GEMINI_API_KEY
```

The configured Gemini model is maintained in the same file.

### AI Responsibilities

Budugu is designed to:

1. Understand user questions.
2. Identify the language used by the user.
3. Provide Telugu or English responses.
4. Explain available government services.
5. Provide available government scheme information.
6. Direct users to official websites where appropriate.
7. Avoid inventing government eligibility rules or application statuses.

### Security

The Gemini API key must remain on the server.

Do not expose the key in React components or browser-side JavaScript.

---

## 9. Supabase Database

JanaSeva uses Supabase for database and authentication integration.

### Database Configuration

The project uses Supabase server-side database access for scheme information.

The scheme-loading functionality is maintained in:

```text
src/lib/schemes-db.server.ts
```

### Schemes Table

The application expects a database table named:

```text
public.schemes
```

The table must be created and configured according to the fields expected by the application's scheme-loading code.

The project should include relevant scheme information such as:

- Scheme name
- Category
- Description
- Benefits
- Delivering department
- Eligibility requirements
- Required documents
- Ineligibility conditions
- Application steps
- Official website
- Last updated date
- Income limits

**Important:** The database schema must match the application's actual TypeScript data mapping. Creating a table with different column names may cause database errors.

---

## 10. Language Support

JanaSeva supports:

**Telugu:** తెలుగు

**English:** English

Users can switch languages using the language toggle.

The application aims to make government information accessible to users with different language preferences.

---

## 11. Build for Production

To generate a production build:

```powershell
bun run build
```

To check code quality:

```powershell
bun run lint
```

To execute tests:

```powershell
bun run test
```

Review the build output and resolve errors before deployment.

---

## 12. Troubleshooting

### Problem 1: Gemini API Key Error

Possible message:

```text
GEMINI_API_KEY is missing
```

Solution:
- Verify the `.env` file.
- Check the environment variable name.
- Restart the development server.
- Ensure the key comes from Google AI Studio.

### Problem 2: Gemini Rate Limit Error

Possible message:

```text
429 Rate Limit Exceeded
```

Solution:
- Check the selected model.
- Review the API account's available quota.
- Check rate limits and billing requirements.
- Use a model available to your account.

### Problem 3: Supabase Schemes Table Error

Possible message:

```text
Could not find the table 'public.schemes'
```

Solution:
- Verify that the `schemes` table exists.
- Check the `public` schema.
- Verify database column names.
- Refresh the Supabase schema cache if necessary.

### Problem 4: Invalid Supabase URL

Possible message:

```text
Invalid supabaseUrl
```

Solution:
- Verify the Supabase project URL.
- Ensure it starts with `https://`.
- Check the environment variable names.
- Restart the development server.

### Problem 5: Port Already in Use

Possible message:

```text
Port 8080 is in use
```

Solution:

Vite may automatically start on another available port.

Use the Local URL displayed in the terminal.

---

## 13. Security Guidelines

Security is important because JanaSeva is designed to provide public-facing government service information.

- Never commit API keys.
- Never expose Supabase service role keys.
- Keep sensitive operations on the server.
- Use appropriate Supabase Row Level Security policies.
- Validate user input on the server.
- Avoid exposing private user information.
- Use HTTPS in production.
- Keep dependencies updated.
- Restrict administrative database operations.
- Do not trust AI-generated eligibility or application status without verified information.

---

## 14. Future Improvements

Planned areas for future development may include:

- Advanced AI-powered citizen assistance.
- Voice-based Telugu interactions.
- Improved scheme discovery.
- Eligibility assistance.
- More government service integrations.
- Better accessibility.
- Improved mobile experience.
- Administrative dashboard.
- More language support.
- Verified government information updates.

---

## 15. Disclaimer

JanaSeva AI is an independent citizen assistance platform.

It is not an official Government of Andhra Pradesh or Government of India website.

Information is provided for general guidance and educational assistance.

Users should verify scheme eligibility, benefits, application deadlines, and official requirements through the respective government departments and official portals.

Government rules and benefits may change.

---

## 16. License

This project is currently maintained as an independent development project.

Add an appropriate open-source license before publicly distributing or permitting reuse of the source code.

---

## 17. Project Information

**Project Name:** JanaSeva AI

**Project Category:** Government Services Assistance Platform

**Frontend:** React.js + TypeScript

**Application Framework:** TanStack Start

**Database:** Supabase

**AI Assistant:** Budugu

**AI Provider:** Google Gemini

**Supported Languages:** Telugu and English

**Development Environment:** Visual Studio Code

---

### 🇮🇳 JanaSeva AI

**ప్రజల కోసం, ప్రజల సేవ.**

*Making government services simple, accessible, and understandable for everyone.*
