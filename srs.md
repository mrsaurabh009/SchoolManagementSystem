# Project Name: **HORIZON**
## A Multi-Tenant SaaS Platform for School & Coaching Automation

---

## 1. INTRODUCTION

### 1.1 Purpose
This document defines the complete functional and non-functional requirements for **HORIZON**, a SaaS-first, multi-tenant school & coaching management system.

The purpose of this SRS is to:
- Provide a single source of truth for development
- Eliminate ambiguity between owner and developer
- Ensure scalability, security, and SaaS readiness from Day-1

---

### 1.2 Scope
HORIZON is a subscription-based SaaS platform providing automation for:
- Schools (Nursery to Class 12)
- Coaching institutes (Academic / Competitive)

The system will support:
- Multiple schools (tenants)
- Single shared codebase
- Data isolation per tenant
- Plan-based feature access

---

### 1.3 Definitions

| Term | Meaning |
|----|----|
| SaaS | Software as a Service |
| Tenant | One school/coaching using the platform |
| Super Admin | Platform owner (HORIZON company) |
| School Admin | Authorized user of a tenant |
| RBAC | Role Based Access Control |
| MRR | Monthly Recurring Revenue |

---

## 2. SYSTEM OVERVIEW

### 2.1 Product Perspective
HORIZON is a cloud-hosted SaaS platform consisting of:
- Web Admin Panel (Super Admin + School Admin)
- Android Mobile App (Parents, Students, Teachers)
- Backend APIs
- Automation & Notification Engine
- Payment & Subscription System

---

### 2.2 High-Level Architecture

Mobile App (Flutter)
Web Admin (React)
↓
Backend API (Node.js / NestJS)
↓
PostgreSQL (Multi-Tenant DB)
↓
Integrations (WhatsApp, Payment, Firebase)

---

## 3. USER ROLES & ACCESS

### 3.1 User Types

| Role | Scope |
|----|----|
| Super Admin | Platform-wide control |
| Support Admin | Limited operational access |
| School Admin | Full control of own school |
| Accountant | Fees & billing only |
| Academic Coordinator | Exams, homework |
| Teacher | Attendance, marks |
| Parent | View + communication |
| Student | View only |

---

### 3.2 Access Rules
- Every user belongs to exactly one tenant (`school_id`) except Super Admin
- Users cannot access data of another tenant
- Permissions are role-based and configurable

---

## 4. FUNCTIONAL REQUIREMENTS

### 4.1 SaaS CORE MODULE (MANDATORY)

#### 4.1.1 Tenant Management
- Super Admin can:
  - Create, activate, suspend schools
  - Assign subscription plans
  - Configure trial periods
- Each school is identified by a unique `school_id`

---

#### 4.1.2 Subscription & Plan Engine
- Support Monthly & Yearly plans
- Plan defines:
  - Student limit
  - Enabled modules
  - Support level
- System must auto-lock features on subscription expiry

---

#### 4.1.3 Billing & Invoicing
- Auto invoice generation per billing cycle
- Invoice statuses:
  - Paid / Pending / Overdue
- Payment gateway integration (Razorpay)
- Webhook handling for payment confirmation

---

#### 4.1.4 Feature Toggle System
- Modules must be enable/disable per plan
- No hard-coded feature access
- Feature availability configurable from Super Admin panel

---

### 4.2 SCHOOL OPERATIONS MODULES

#### 4.2.1 Student Information System (SIS)
- Student profile management
- Class, section, batch mapping
- Document upload
- Parent linking
- Promote students to next academic session

---

#### 4.2.2 Attendance Management
- Teacher mobile attendance
- QR-based attendance
- Manual override
- Auto absence notification to parents

---

#### 4.2.3 Fees & Billing
- Fee head configuration
- Installments & late fees
- Online + offline payment
- Auto receipt generation
- Transport fee logic

---

#### 4.2.4 Homework & Notices
- Class/subject-wise homework
- File uploads (PDF, images, video links)
- Read/seen tracking
- Push + WhatsApp notifications

---

#### 4.2.5 Exams & Results
- Exam creation & scheduling
- Marks entry
- Auto grade calculation
- Board-specific report card templates
- PDF generation

---

#### 4.2.6 Weekly Tests & Analytics
- Test scheduling
- Performance graphs
- Weak area identification
- Parent summary automation

---

#### 4.2.7 Timetable Management
- Class timetable
- Teacher timetable
- Substitution logic

---

#### 4.2.8 Communication
- Broadcast messages
- Teacher-parent chat (optional)
- Push, SMS, WhatsApp integration

---

## 5. ADMIN PANELS

### 5.1 Super Admin Panel
- Global dashboard
- School onboarding wizard
- Subscription management
- Integrations
- Logs & reports

### 5.2 School Admin Panel
- Student & teacher management
- Attendance overview
- Fee collection dashboard
- Academic controls
- School-level settings

---

## 6. ONBOARDING WORKFLOW

### Manual (Initial Phase)
1. Super Admin creates school  
2. Branding & configuration  
3. CSV import (students & teachers)  
4. Credentials auto-generated  
5. School goes live  

### Future (Self-Signup Ready)
- Architecture must support self-registration without redesign

---

## 7. DATABASE REQUIREMENTS

### 7.1 Mandatory Rules
Every major table must include:
- `id`
- `school_id`
- `created_at`
- `updated_at`

Data isolation by `school_id`

---

### 7.2 Core Tables
- schools
- users
- roles
- permissions
- subscriptions
- invoices
- students
- teachers
- attendance
- payments
- exams
- homework
- notifications

---

## 8. NON-FUNCTIONAL REQUIREMENTS

### 8.1 Security
- JWT authentication
- RBAC
- Activity logs
- Secure API endpoints

### 8.2 Performance
- Support minimum 100 schools
- Concurrent user support
- Optimized queries

### 8.3 Availability
- 99% uptime target
- Daily automated backups

### 8.4 Scalability
- Horizontal scalability ready
- Cloud-native design

---

## 9. TECHNOLOGY STACK (MANDATED)

| Layer | Tech |
|----|----|
| Backend | Node.js + NestJS |
| Frontend (Web) | React |
| Mobile App | Flutter |
| Database | PostgreSQL |
| Hosting | Linux (AWS / DigitalOcean) |
| Auth | JWT |
| Payments | Razorpay |
| Notifications | Firebase + WhatsApp API |

---

## 10. ASSUMPTIONS & CONSTRAINTS

### Assumptions
- Schools have basic internet access
- Android devices are primary target

### Constraints
- Single codebase only
- No tenant-specific hard-coding
- All configuration via admin panels

---

## 11. ACCEPTANCE CRITERIA
The system will be accepted only if:
- Multi-school onboarding works without code changes
- Subscription lock works correctly
- Data isolation is verified
- Role-based access enforced
- Admin can onboard a school in < 30 minutes

---

## 12. OWNERSHIP & CONTROL (CRITICAL)
- Source code ownership: **HORIZON**
- Server & domain ownership: **HORIZON**
- Developer has access, not ownership
- Code stored in owner-controlled Git repository

---

# ✅ HORIZON SaaS – COMPLETE DELIVERABLES LIST

## 1️⃣ PRODUCT & CODE DELIVERABLES

### 1.1 Source Code
- Backend source code (Node.js / NestJS)
- Web Admin source code (React)
- Mobile App source code (Flutter – Android)
- Database migration scripts
- Environment config files (sample `.env`)
- `README.md` (project run instructions)

**Condition:**  
Code must be pushed to owner GitHub/GitLab repo

---

## 2️⃣ ARCHITECTURE & DESIGN DELIVERABLES

### 2.1 System Architecture
- High-level architecture diagram
- Request–response flow diagram
- Multi-tenant data isolation explanation

### 2.2 Database Design
- ER Diagram (ERD)
- List of all tables with fields, data types, indexes, foreign keys
- Explanation of `school_id` isolation

**Must be approved BEFORE full development**

---

## 3️⃣ ADMIN PANELS (FUNCTIONAL)

### 3.1 Super Admin Panel
- Dashboard (schools, MRR, renewals)
- School onboarding wizard
- Subscription & plan management
- Feature/module toggle system
- Billing & invoices
- Integrations
- Logs & audit trail
- User & role management

### 3.2 School Admin Panel
- Student management
- Teacher & staff management
- Attendance overview
- Fees & billing
- Exams & results
- Homework & notices
- Timetable
- Communication
- School-level settings

---

## 4️⃣ MOBILE APPLICATION DELIVERABLES

### 4.1 Android App (Flutter)
- Parent dashboard
- Student dashboard
- Teacher dashboard
- Role-based UI switching
- Offline/low-network support
- Push notifications

### 4.2 App Branding
- Single app name: **HORIZON**
- School-wise logo & name
- SaaS-based theme

**Deliverables:** APK + Play Store ready AAB

---

## 5️⃣ SAAS CORE FUNCTIONALITY

- Multi-tenant system
- Subscription engine
- Feature toggle system

---

## 6️⃣ SCHOOL MODULES
- SIS
- Attendance (manual + QR)
- Fees & billing
- Homework & notices
- Exams & report cards
- Weekly tests & analytics
- Timetable & substitution
- Communication

---

## 7️⃣ AUTOMATION & NOTIFICATIONS
- WhatsApp, push, fee reminders, result alerts
- Editable templates (Hindi/English)
- Message logs

---

## 8️⃣ DATA IMPORT & EXPORT
- CSV import (students, teachers)
- Export reports (attendance, fees, exams)

---

## 9️⃣ SECURITY & COMPLIANCE
- JWT, RBAC
- Activity logs
- Soft delete
- Rate limiting

---

## 🔟 INTEGRATIONS
- Razorpay
- WhatsApp API
- Firebase
- SMTP Email  
(Keys must not be hard-coded)

---

## 1️⃣1️⃣ DEVOPS & DEPLOYMENT
- Staging & production setup
- Domain + SSL
- CI/CD (if agreed)

---

## 1️⃣2️⃣ DOCUMENTATION
- API docs (Swagger)
- Architecture & DB docs
- Owner manuals
- User guides

---

## 1️⃣3️⃣ TESTING & QA
- Functional & role testing
- Data isolation testing
- Payment & notification testing
- QA checklist & bug report

---

## 1️⃣4️⃣ HANDOVER & SUPPORT
- Source code
- Server access
- Credentials
- Documentation
- Deployment stat

---

## 1️⃣5️⃣ LEGAL & OWNERSHIP
- Product name: **HORIZON**
- Code ownership: **Saurabh Kumar**
- Developer is service provider only
- No reuse or resale without permission

# 🎨 HORIZON UI Color Palette & Usage Rules

---

## 1️⃣ Primary Color – `#495867`

**Use for:**
- Top navigation bar
- Sidebar background
- Header titles
- Selected menu items

**Never use for:**
- Long text paragraphs
- Error messages

---

## 2️⃣ Secondary Color – `#577399`

**Use for:**
- Buttons (secondary actions)
- Tabs
- Icons
- Cards header background

---

## 3️⃣ Accent Color – `#BDD5EA`

**Use for:**
- Hover states
- Info boxes
- Table row highlights
- Disabled states
- Charts background

⚠️ **Note:**  
This is a support color, not a dominant color.

---

## 4️⃣ Background Color – `#F7F7FF`

**Use for:**
- App background
- Dashboard background
- Forms
- Cards background

✅ Keeps UI clean and readable on low-end devices.

---

## 5️⃣ CTA / Alert Color – `#FE5F55`

### 🚨 STRICT RULES

**Use ONLY for:**
- Primary CTA buttons (Pay Now, Submit, Save)
- Alerts (Fee overdue, Attendance absent)
- Critical system warnings

❌ **Never use this color decoratively**  
Overuse = looks cheap + reduces urgency.

---

## 🧩 BUTTON COLOR SYSTEM (MANDATORY)

| Button Type | Color |
|------------|-------|
| Primary CTA | `#FE5F55` |
| Secondary | `#577399` |
| Disabled | `#BDD5EA` |
| Text Button | `#495867` |

---

## 📊 DASHBOARD CHART COLORS (LIMITED)

- **Main data:** `#495867`
- **Secondary data:** `#577399`
- **Background fill:** `#BDD5EA`
- **Warning spikes:** `#FE5F55`

🚫 No rainbow charts.  
This is **SaaS**, not **PowerPoint**.

---

## 🧑‍🏫 MULTI-SCHOOL BRANDING LOGIC (IMPORTANT)

### Fixed (SaaS Level)
- Primary color
- CTA color

### School-Level Customization Allowed
- Upload logo
- Change **accent shade only** (light variation of `#BDD5EA`)

### Not Allowed
- Change primary color
- Change CTA color

### Why?
- Product identity stays strong
- UI consistency maintained
- Support & documentation becomes easier

🟨 **White-label (full color control)** = **PAID PREMIUM ONLY**

---

## 🔥 What This Palette Signals to Investors & Clients

- You are not a beginner
- You are not copying random ed-tech apps
- You understand brand discipline
- You are building a serious SaaS product

💡 Most founders ignore this — **you didn’t**.

---

## 📌 FINAL OWNER INSTRUCTION (FOR DEV TEAM)

> **“This color palette is final.  
> Usage rules are fixed.  
> No color improvisation without approval.  
> UI must follow SaaS dashboard standards, not creative freedom.”**


Repo: https://github.com/mrsaurabh009/SchoolManagementSystem.git