import type { Project } from "./projects";

type ProjectTranslation = {
  metric?: string;
  hosting?: string;
  outcome: string;
  summary: string;
  description: string;
  problem?: string;
  solution: string;
  myRole: string;
  result?: string;
  highlights: string[];
};

const SHARED_ROLE_EN =
  "I own the tech stack, database design, process flow and business requirements, and build with AI-assisted development. Every release goes through UAT and deploys outside working hours.";
const SHARED_RESULT_EN =
  "Part of the 10 production applications that replaced paper, Excel and manual processes.";
const PROTOTYPE_NOTE_EN = "Prototype. Not yet in production.";

export const projectsEn: Record<string, ProjectTranslation> = {
  "vertex-hr": {
    metric: "150 active employees",
    hosting: "On-premise",
    outcome: "HRIS for 150 active employees, replacing paper and Excel.",
    summary:
      "HRIS that evolved from a digital payslip portal; payroll, attendance, leave, overtime, reports, audit trail, PWA.",
    description:
      "HRIS that evolved from a digital payslip portal; covers payroll, attendance, leave, overtime, reports, audit trail, and PWA for 150 active employees.",
    problem: "Payslips and employee data were handled on paper and Excel.",
    solution:
      "Web and PWA-based HRIS portal for payroll, attendance, leave, overtime, reports, and audit trail.",
    myRole: SHARED_ROLE_EN,
    result: "Replaced paper and Excel for all active employees.",
    highlights: [
      "PWA Support — install directly on Android & iOS from the browser.",
      "Employee data, payroll, digital payslips, and payroll history.",
      "Attendance, leave requests & approvals, and overtime calculation.",
      "Reports, employee self-service, and audit trail.",
    ],
  },
  "vertex-qc": {
    metric: "10 users (NG Checker)",
    hosting: "Cloud",
    outcome: "4 digital QC apps used from line level up to management.",
    summary:
      "Covers 4 apps: NG Checker (assembly), Incoming QC, GP12 QC and Customer Standby Check.",
    description:
      "Covers 4 quality control apps: NG Checker (assembly), Incoming QC, GP12 QC, and Customer Standby Check. NG Checker has 10 users, from line leaders and admins to production coordinators and the operations manager.",
    problem: "This process was handled on paper, Excel and manual routines.",
    solution:
      "Four digital quality inspection modules with RBAC from line level up to management.",
    myRole: SHARED_ROLE_EN,
    result: "Digital quality checks used from line level up to management.",
    highlights: [
      "NG Checker (assembly) — 10 users from line leaders to operations manager.",
      "Incoming QC for incoming material inspection.",
      "GP12 QC and Customer Standby Check.",
      "Strict RBAC and audit trail.",
    ],
  },
  "barcode-label-printer": {
    hosting: "On-premise",
    outcome: "Prints finished-goods barcode labels to customer specs.",
    summary:
      "Prints finished-goods barcode labels configured to each customer's requirements.",
    description:
      "Desktop app that prints finished-goods barcode labels configured to each customer's requirements using Zebra printers.",
    problem: "This process was handled on paper, Excel and manual routines.",
    solution:
      "Python desktop app to generate and print Data Matrix labels directly to Zebra printers.",
    myRole: SHARED_ROLE_EN,
    result: SHARED_RESULT_EN,
    highlights: [
      "Generate Data Matrix labels configured to customer requirements.",
      "Direct printing to Zebra printers.",
      "Batch printing with queue and real-time print logs.",
    ],
  },
  "guest-log-app": {
    hosting: "On-premise",
    outcome: "Digital guest registration with camera and barcode.",
    summary: "Digital guest registration desktop app with camera and barcode.",
    description:
      "Desktop app for digital guest registration, replacing manual guestbooks with camera capture and barcode scan.",
    problem: "This process was handled on paper, Excel and manual routines.",
    solution: "Digital guest registration with camera capture and barcode check-in.",
    myRole: SHARED_ROLE_EN,
    result: SHARED_RESULT_EN,
    highlights: [
      "Automatic visitor photo via camera.",
      "Automatic check-in via barcode scan.",
      "Visit history stored in database.",
    ],
  },
  "attendance-management": {
    metric: "< 1 hour recap",
    hosting: "On-premise",
    outcome: "Pulls real-time attendance data and reports directly to HQ.",
    summary:
      "Pulls real-time data from the attendance machines and reports directly to HQ.",
    description:
      "Attendance management app that pulls real-time data from the attendance machines and reports directly to HQ.",
    problem: "The attendance recap took several days and shifts were scheduled manually.",
    solution: "Real-time data pull from attendance machines with direct reporting to HQ.",
    myRole: SHARED_ROLE_EN,
    result: "The recap now finishes in under one hour.",
    highlights: [
      "Real-time sync from attendance machines.",
      "Direct reporting to HQ.",
      "Reduced recap time from several days to under one hour.",
    ],
  },
  "it-operation": {
    hosting: "Cloud",
    outcome: "Internal IT operations app hosted on its own domain.",
    summary: "Internal IT operations app hosted in the cloud on its own domain.",
    description: "Internal IT operations app supporting daily IT operations management.",
    problem: "This process was handled on paper, Excel and manual routines.",
    solution: "Cloud-hosted web application for internal IT operations.",
    myRole: SHARED_ROLE_EN,
    result: SHARED_RESULT_EN,
    highlights: [
      "Hosted in the cloud on its own domain.",
      "Supports daily internal IT operations.",
    ],
  },
  "internal-events": {
    hosting: "Cloud",
    outcome: "Manages internal company events.",
    summary: "Manages internal company events.",
    description: "On-premise internal web application for managing internal company events.",
    problem: "This process was handled on paper, Excel and manual routines.",
    solution: "Centralized platform for managing internal company events.",
    myRole: SHARED_ROLE_EN,
    result: SHARED_RESULT_EN,
    highlights: [
      "Internal company event management.",
      "Hosted on-premise.",
    ],
  },
  "vertex-log": {
    outcome: "Warehouse management (WMS) & delivery logistics (DLS) in one app.",
    summary:
      "Warehouse management (WMS) and delivery logistics system (DLS) merged into one app.",
    description:
      "Prototype warehouse management (WMS) and delivery logistics system (DLS) merged into one app.",
    solution: "Unified Next.js, TypeScript, and PWA app for WMS and DLS workflows.",
    myRole: SHARED_ROLE_EN,
    result: PROTOTYPE_NOTE_EN,
    highlights: [
      "Combines WMS and DLS into a single application.",
      "Built with Next.js, TypeScript, and PWA.",
    ],
  },
  "vertex-pro": {
    outcome: "Procurement prototype built with Python and Flask.",
    summary: "Procurement prototype built with Python and Flask.",
    description: "Prototype internal procurement application built with Python and Flask.",
    solution: "Web-based procurement system built with Python and Flask.",
    myRole: SHARED_ROLE_EN,
    result: PROTOTYPE_NOTE_EN,
    highlights: [
      "Procurement document workflow.",
      "Built with Python and Flask.",
    ],
  },
  "bom-configuration": {
    outcome: "Bill-of-materials (BOM) configuration prototype.",
    summary: "Bill-of-materials configuration prototype.",
    description: "Prototype application for managing bill-of-materials (BOM) configuration.",
    solution: "Web-based bill-of-materials configuration tool.",
    myRole: SHARED_ROLE_EN,
    result: PROTOTYPE_NOTE_EN,
    highlights: ["Bill-of-materials (BOM) configuration management."],
  },
  "vehicle-usage": {
    outcome: "Internal company car usage prototype.",
    summary: "Internal company car usage prototype.",
    description: "Prototype application for tracking and scheduling internal company car usage.",
    solution: "Web-based internal company car usage tracking.",
    myRole: SHARED_ROLE_EN,
    result: PROTOTYPE_NOTE_EN,
    highlights: ["Internal company car usage management."],
  },
  "atk-digital": {
    outcome: "Digital office-stationery requests prototype.",
    summary: "Digital office-stationery requests prototype.",
    description: "Prototype application to digitize office-stationery requests.",
    solution: "Web-based digital office-stationery request system.",
    myRole: SHARED_ROLE_EN,
    result: PROTOTYPE_NOTE_EN,
    highlights: ["Digital office-stationery requests."],
  },
};

export function getLocalizedProject(project: Project, locale: "id" | "en"): Project {
  if (locale === "id") return project;
  const en = projectsEn[project.slug];
  if (!en) return project;
  return {
    ...project,
    metric: en.metric ?? project.metric,
    hosting: en.hosting ?? project.hosting,
    outcome: en.outcome,
    summary: en.summary,
    description: en.description,
    problem: en.problem ?? project.problem,
    solution: en.solution,
    myRole: en.myRole,
    result: en.result ?? project.result,
    highlights: en.highlights,
  };
}
