ApniSec - Cybersecurity Issue Management Platform
ApniSec is a specialized management system built for cybersecurity firms to track, manage, and resolve security vulnerabilities. It supports specific assessment types including Cloud Security, Reteam Assessments, and VAPT.

🚀 Live Links
Live Demo: [Insert Your Vercel URL Here]

GitHub Repository: https://github.com/AnandSundram/ApniSec

Technical Architecture (Mandatory OOP)-
Per the assignment requirements (Section 7), this project implements a strict Object-Oriented Programming (OOP) architecture using the Repository-Service-Handler pattern.

  1.Handler Layer (src/app/api/): Manages HTTP requests, status codes, and utilizes Class-based handlers.
  2.Service Layer (src/lib/backend/services/): Contains the business logic, coordinating between data access and external services (like Email).
  3.Repository Layer (src/lib/backend/repositories/): Abstracts the database logic using Prisma 7 to interact with Supabase.


Tech Stack
1.Framework: Next.js 15+ (App Router)
2.Database: Supabase (PostgreSQL)
3.ORM: Prisma 7.2.0
4.Authentication: Custom JWT (JSON Web Tokens) with HTTP-only cookies.
5.Security: Bcrypt (Password Hashing) & Custom Class-based Rate Limiter.
6.Styling: Tailwind CSS.

Key Features & Security
1.Issue Management: Full CRUD (Create, Read, Update, Delete) for security issues with type-based filtering.
2.Authentication System: A custom-built login/register system without 3rd-party dependencies.
3.Rate Limiting: Protects all API endpoints from brute-force attacks (100 req/15 min).
4.SEO Optimized: Achieved 80%+ SEO score using Next.js Metadata API and Semantic HTML.


Local Setup
1.Clone the project:
  git clone https://github.com/AnandSundram/ApniSec.git
  cd ApniSec

2.Install dependencies:
  npm install

3.Environment Setup: Create a .env file in the root:
  DATABASE_URL="your_supabase_connection_string"
  JWT_SECRET="your_secure_random_string"

4.Database Sync:
  npx prisma generate
  npx prisma db push

5.Run Dev Server:
  npm run dev

Optimization Logs
  1.Next.js 15 Compatibility: Updated dynamic route handlers to await parameters to satisfy the latest framework constraints.
  2.Build Stability: Implemented force-dynamic on API routes to ensure successful production builds and real-time data fetching.

  Submitted by: Sundram Anand
