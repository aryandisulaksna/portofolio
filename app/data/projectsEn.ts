import type { Project } from "./projects";

type ProjectTranslation = {
  summary: string;
  description: string;
  highlights: string[];
};

export const projectsEn: Record<string, ProjectTranslation> = {
  "vertex-hr": {
    summary:
      "Internal web-based HRIS system accessible from anywhere and installable directly on smartphones like a native app.",
    description:
      "Vertex HR is an internal HRIS system designed so HR teams and employees can work more efficiently — from anywhere, anytime. Built with Next.js, React, and Tailwind CSS, it ships as a Progressive Web App (PWA) that can be installed directly on smartphones without an App Store. From employee data management, automated payroll, attendance, leave, and overtime to reports and audit trails — everything is integrated into one lightweight, fast, and easy-to-use platform.",
    highlights: [
      "PWA Support — install directly on Android & iOS from the browser, looking and feeling like a native app without the App Store.",
      "Access from anywhere — web-based, accessible from office, home, or field with an internet connection.",
      "Complete employee data management — profiles, roles, departments, employment status, salary info, and emergency contacts in one place.",
      "Announcements, holidays & notifications — important updates delivered straight to the app so nothing is missed.",
      "End-to-end Payroll management — automated calculations, digital payslips, payroll history, flexible payroll types, email & app notifications, plus download & print.",
      "Comprehensive Attendance management — attendance logs, Excel import, automatic overtime calculation, leave requests & approvals, and overtime management.",
      "Complete & exportable reports — payroll, attendance, leave, and overtime reports ready anytime for audits and evaluations.",
      "Employee self-service — every employee can view personal payslips, attendance history, leave balance, and overtime records.",
      "Audit trail & session monitoring — every data change is logged, user activity is monitored, and system security is maintained.",
      "Interactive dashboard — real-time HR data summaries in an informative visual layout for faster decision-making.",
    ],
  },
  "vertex-vault": {
    summary:
      "Centralized Flask-based document storage system with end-to-end encryption — files can only be read and downloaded through the system, never directly from the server.",
    description:
      "VertexVault is an internal document management system (DMS) built with Python Flask. Every uploaded file is encrypted before being stored on the server — meaning anyone opening files directly from server storage cannot read them. Access, previews, and downloads are only possible through VertexVault with valid authentication. Designed to protect company document confidentiality while keeping archives structured.",
    highlights: [
      "End-to-end encryption — every file is encrypted on upload and cannot be read if accessed directly from the server.",
      "Supports all file types — Office documents (Word, Excel, PowerPoint), PDFs, ZIPs, images, and more in one system.",
      "Automatic organization by date — files are automatically sorted into folders by year, month, and upload date.",
      "Folder badges — each folder displays the count and types of documents inside for easier archive navigation.",
      "Filter & search — find files quickly by date, document type, tag, or keyword.",
      "Important item tagging — mark crucial documents so they are easy to find without browsing the entire archive.",
      "Secure download — files can only be downloaded through the system after authentication, never via direct server paths.",
      "Storage analytics — summary of file counts, total storage used, document type distribution, and upload statistics.",
    ],
  },
  "barcode-label-printer": {
    summary:
      "Python desktop application to generate and print Data Matrix labels to Zebra printers — meeting customer barcode requirements with precise, standardized content formatting.",
    description:
      "Built to fulfill product labeling requirements as a supplier — not generic labels, but Data Matrix codes with a specific content structure readable only by the customer's scanner application. Each label embeds crucial data such as production date, part code, and tracking information needed for traceability if field issues occur. Printed directly to Zebra printers without logos, matching customer industrial standards.",
    highlights: [
      "Generate Data Matrix with custom content structure — code format tailored exactly to the customer's scanner requirements.",
      "Crucial data embedded in every label — production date, part code, and tracking info for traceability and issue handling.",
      "Direct printing to Zebra printers — clean label output without logos, matching customer industrial standards.",
      "Custom serial numbers — flexible serial numbering with configurable prefixes, formats, and sequences per project.",
      "Database import — part and production data can be imported from Excel/CSV or direct database connections.",
      "Batch printing with queue system — print hundreds of labels at once during peak production without triggering one by one.",
      "Data export — print history can be exported for documentation, audits, or customer reporting.",
      "Real-time logs — every print activity is automatically recorded with timestamp, operator, and label details.",
      "Analysis & statistics — daily print summaries, per-project stats, peak printing hours, and inactive part detection.",
    ],
  },
  "guest-log-app": {
    summary:
      "Python-based visitor management app with camera capture, automatic barcode check-in, and guard seal — replacing manual guestbooks with a safer, traceable system.",
    description:
      "Guest Log App replaces manual visitor logging that is prone to inaccurate data and security gaps. Every incoming visitor is photographed directly by the app's camera, check-in is automated via barcode scan, and the visitor's phone camera must be sealed by security before check-in is allowed. All visit data — photo, identity, purpose, organization, and duration on-site — is stored in a database for security audits.",
    highlights: [
      "Automatic visitor photo via camera — every visitor is photographed at check-in and stored with visit data.",
      "Automatic barcode check-in — visitors scan their ID barcode and arrival time is logged without manual typing.",
      "Guard camera seal — visitor phone cameras must be sealed by security before check-in is processed.",
      "Security check-out — visitor departure is confirmed and recorded by security officers so no exit goes unlogged.",
      "Real-time summary — dashboard shows the live count of visitors currently on-site.",
      "Complete visit reports — includes visit duration, purpose, organization, host name, and check-in/check-out timestamps.",
      "Centralized database — full visit history stored permanently, searchable and filterable for investigations or audits.",
    ],
  },
  "vertex-pro": {
    summary:
      "Internal procurement document management system — from Demand creation, Purchase Order, to Outsource Document — in one centralized platform replacing manual spreadsheets.",
    description:
      "VertexPRO was born from real field needs: procurement documents previously handled manually across separate spreadsheets, prone to human error and hard to track. Built with Python Flask, it unifies the entire document flow — from Demands that can be directly assigned into POs, Outsource Documents, to procurement reports and analytics — in one structured, auditable system.",
    highlights: [
      "Demand, PO, and Outsource Document creation in one platform — no switching between files or apps.",
      "Assign PO from Demand — convert approved Demands directly into Purchase Orders with data carried over automatically.",
      "Excel data import — vendor data, items, or price references can be bulk-imported from Excel.",
      "Export reports & analytics — procurement reports and analyses ready for management review or audits.",
      "Comprehensive analytics dashboard — document status summaries, procurement trends, vendor distribution, and KPIs.",
      "Deep category analysis — breakdown by item type, department, vendor, and period for better decision-making.",
      "Real-time document status tracking — clear statuses (draft, pending, approved, rejected) monitorable anytime.",
      "Document revision history — every change is logged with who made it, when, and what changed.",
    ],
  },
  "vertex-eq": {
    summary:
      "Template-based equipment inspection and maintenance system with QR codes, multi-level approval, and offline support — built so field technicians can work without connectivity barriers.",
    description:
      "VertexEQ transforms how maintenance and engineering teams manage equipment inspections. Instead of paper forms or spreadsheets, technicians simply scan the QR code on a device, pick the matching inspection template, and fill in the values. Built as a PWA with Next.js and TypeScript, it supports full offline mode with a sync queue, multi-level approvals, and detailed audit trails.",
    highlights: [
      "QR code-based inspection — scan a device's QR code to open the exact inspection form immediately.",
      "Smart template system — users only fill in content; document format and fields adapt automatically to the chosen template.",
      "Multi-level approval — every inspection document passes through configurable organizational approval chains.",
      "Offline mode & sync queue — inspections continue without internet; data saves locally and syncs automatically when online.",
      "PWA — installable on smartphones and tablets like a native app without an App Store.",
      "Detailed audit trail — every action is logged: who filled it, who approved it, when, from which device, and status history.",
      "Integrated issue investigation — dedicated threads for follow-up documentation, photo evidence, and resolution.",
      "Maintenance dashboard — summary of inspection statuses, overdue equipment, issue trends, and team performance.",
    ],
  },
  "vertex-log": {
    summary:
      "Two-way warehouse management system — WRS for inbound receiving to storage, DLS for production output to delivery — with unique QR labels, daily serial numbers, and full per-label traceability.",
    description:
      "VertexLOG solves real manufacturing warehouse challenges: tracking every unit from receiving to finished goods delivery with accuracy and speed. Split into two integrated apps — WRS (Warehouse Receiving System) for inbound and DLS (Delivery & Logistics System) for outbound — each unit gets a unique QR label with a daily-resetting serial number, offline mode, and sync queue.",
    highlights: [
      "Two integrated apps — WRS for inbound (receiving → warehouse) and DLS for outbound (production → delivery).",
      "Unique QR label per unit — no duplicates; serial numbers automatically reset daily for easy identification.",
      "Scan & label system — every movement is recorded via QR scan, eliminating manual input and human error.",
      "Detailed per-label traceability — track full history of each unit: origin, storage location, moves, operators, and recipient.",
      "Offline mode & sync queue — warehouse operations continue without internet and sync automatically when online.",
      "Complete audit trail — every transaction is permanently logged with timestamp, user, and movement details.",
      "PWA — installable on handheld scanners, tablets, or smartphones without an App Store.",
      "Real-time warehouse dashboard — live stock, daily movements, delivery status, and alerts.",
    ],
  },
  "vertex-qc": {
    summary:
      "Two-module quality control system — Incoming QC and GP12 — with per-area inspection forms, strict RBAC, deep analytics dashboard, and complete audit trails.",
    description:
      "VertexQC is built for manufacturing quality control environments that demand high precision and accountability. It features two integrated modules: Incoming QC for inspecting supplier materials and GP12 for production process inspections per area, backed by granular RBAC, custom analytics, and full audit trails.",
    highlights: [
      "Two integrated modules — Incoming QC for supplier material inspection and GP12 for production area inspection.",
      "Per-area inspection forms — inspectors input data directly at inspection points with area-specific forms.",
      "Strict RBAC — granular Role-Based Access Control so users only access, input, or approve within their assigned role and area.",
      "Deep analytics dashboard — defect trends, breakdowns by supplier/area/defect type, pass rates, and quality KPIs.",
      "Tailored analysis — custom reports and charts designed around actual QC team workflows.",
      "Complete audit trail — every transaction, status change, and user action is permanently recorded.",
      "Data import & export — import reference data from Excel; export inspection reports for reviews or customer submissions.",
      "Printable reports — print standardized inspection reports directly from the system.",
    ],
  },
};

export function getLocalizedProject(project: Project, locale: "id" | "en"): Project {
  if (locale === "id") return project;
  const en = projectsEn[project.slug];
  if (!en) return project;
  return {
    ...project,
    summary: en.summary,
    description: en.description,
    highlights: en.highlights,
  };
}
