import { siteConfig } from "@/config/site";

export type Project = {
  slug: string;
  shortTitle: string;
  title: string;
  category: string;
  featured?: boolean;
  summary: string;
  scale: string[];
  tools: string[];
  filters: string[];
  businessQuestion: string;
  supportedFinding: string;
  syntheticNotice: string;
  overview: string;
  data: string[];
  role: string[];
  process?: string[];
  kpis?: { name: string; definition: string }[];
  gallery: { src: string; alt: string; caption: string }[];
  findings: string[];
  recommendations: string[];
  ethicalSafeguards?: string[];
  limitations: string[];
  repository: string;
  repositoryLinks: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "loan-portfolio-risk-dashboard",
    shortTitle: "Loan Portfolio Risk Dashboard",
    title: "Loan Portfolio Risk Dashboard: Identifying High-Risk Customer Segments",
    category: "Financial and Customer Analytics",
    summary:
      "Analysed a synthetic three-year lending portfolio to identify customer groups associated with default risk, weak risk-adjusted profitability and potential churn.",
    scale: [
      "2,600 fictional customers",
      "3,600 loan records",
      "56,826 payment records",
      "Four loan products",
      "Reporting period from 2023 through 2025"
    ],
    tools: ["Power BI", "SQL", "DAX", "Power Query", "Dimensional modelling", "Customer segmentation"],
    filters: ["Financial analytics", "Power BI", "SQL"],
    businessQuestion:
      "Which customer groups contribute most to default risk, reduced profitability or potential churn?",
    supportedFinding:
      "High-risk customer groups recorded materially higher default rates than low-risk groups.",
    syntheticNotice:
      "This project uses synthetic data created for portfolio demonstration. It does not contain real customer or financial information.",
    overview:
      "A fictional retail lender needed to determine where underwriting, pricing, collection and retention attention should be concentrated.",
    data: [
      "Customer dimension with credit score, debt-to-income ratio, employment category and region",
      "Loan fact table with product, expected loss and risk-adjusted profitability indicators",
      "Payment fact table with payment behaviour and late-payment patterns",
      "Date dimension supporting monthly and multi-year reporting",
      "Potential churn indicator used as a modelled portfolio signal, not confirmed customer behaviour"
    ],
    role: [
      "Designed the analytical framework",
      "Cleaned and validated source data",
      "Built the relational model",
      "Wrote SQL analysis queries",
      "Defined DAX measures",
      "Developed customer-risk segments",
      "Designed dashboard pages",
      "Validated Power BI outputs against SQL",
      "Produced management recommendations"
    ],
    process: ["Inspect", "Clean", "Standardise", "Model", "Analyse", "Segment", "Visualise", "Validate", "Recommend"],
    gallery: [
      {
        src: "/project-images/loan/dashboard-overview.png",
        alt: "Loan portfolio overview dashboard screenshot",
        caption: "Portfolio overview dashboard"
      },
      {
        src: "/project-images/loan/dashboard-customer-segments.png",
        alt: "Customer risk and profitability dashboard screenshot",
        caption: "Customer risk and profitability dashboard"
      },
      {
        src: "/project-images/loan/power-bi-model.png",
        alt: "Loan portfolio Power BI model diagram",
        caption: "Power BI model diagram"
      }
    ],
    findings: [
      "High-risk customer groups recorded materially higher default rates than low-risk groups.",
      "Risk concentration varied by employment status, age band and debt burden.",
      "Revenue alone did not reveal risk-adjusted product profitability.",
      "Some customer groups combined high default risk with elevated potential churn.",
      "Regional averages concealed meaningful differences in credit performance."
    ],
    recommendations: [
      "Strengthen underwriting for high-risk combinations of weak credit and high debt burden.",
      "Build early-warning monitoring around repeated late payments.",
      "Evaluate products using expected loss and net profit, not revenue alone.",
      "Separate collection decisions from customer-retention decisions.",
      "Review whether loan pricing compensates for observed risk."
    ],
    limitations: [
      "The data are synthetic.",
      "The analysis is descriptive.",
      "Potential churn is modelled rather than confirmed behaviour.",
      "Production use would require regulatory, fairness and model-validation review.",
      "The project does not prove that the recommended actions would reduce default."
    ],
    repository: siteConfig.projects.loan.github,
    repositoryLinks: [
      { label: "Main GitHub repository", href: siteConfig.projects.loan.github },
      { label: "SQL folder", href: `${siteConfig.projects.loan.github}/tree/main/sql` },
      { label: "DAX measures", href: `${siteConfig.projects.loan.github}/tree/main/dax` },
      { label: "Data dictionary", href: `${siteConfig.projects.loan.github}/tree/main/docs` },
      { label: "Case-study documentation", href: `${siteConfig.projects.loan.github}/tree/main/docs` },
      { label: "Dashboard images", href: `${siteConfig.projects.loan.github}/tree/main/images` }
    ]
  },
  {
    slug: "ngo-distribution-performance-dashboard",
    shortTitle: "NGO Distribution Performance Dashboard",
    title: "NGO Distribution Performance Dashboard: Monitoring Coverage, Adequacy and Stockouts",
    category: "Operations and Social-Impact Analytics",
    summary:
      "Modelled a fictional 30-site field programme to identify low coverage, delivery delays, commodity stockouts and location-level service gaps.",
    scale: [
      "30 fictional programme sites",
      "Five regions",
      "1,440 distribution events",
      "1,440 inventory snapshots",
      "4,168 beneficiary survey responses",
      "Four commodity groups"
    ],
    tools: ["Power BI", "SQL", "DAX", "Power Query", "KPI development", "Operational analysis", "Survey and inventory reporting"],
    filters: ["Operations analytics", "Power BI", "SQL"],
    businessQuestion:
      "Where are service-delivery gaps, stockouts, delayed distributions and inadequate coverage occurring?",
    supportedFinding:
      "Programme averages concealed meaningful variation across regions, remoteness categories and commodity groups.",
    syntheticNotice: "All programme sites, beneficiaries, survey responses and operational records are fictional.",
    overview:
      "Fictional programme management needed to identify where service-delivery problems were concentrated rather than relying on one overall average.",
    data: [
      "Programme locations by region and remoteness category",
      "Distribution events with planned and delivered quantities",
      "Inventory records with stockout days by commodity group",
      "Beneficiary survey responses covering satisfaction, complete receipt and access barriers",
      "Operational metrics for coverage, adequacy and delivery timeliness"
    ],
    role: [
      "Defined the KPI framework",
      "Cleaned and standardised field data",
      "Designed the dimensional model",
      "Recalculated operational metrics",
      "Wrote SQL queries",
      "Developed DAX measures",
      "Compared sites, regions, commodities and accessibility levels",
      "Built dashboard pages",
      "Documented KPI definitions and limitations"
    ],
    kpis: [
      { name: "Coverage rate", definition: "Delivered units divided by planned units for the reporting period." },
      { name: "Adequacy rate", definition: "Share of distributions meeting the defined adequacy threshold." },
      { name: "On-time delivery rate", definition: "Share of distribution events completed within the expected delivery window." },
      { name: "Stockout days", definition: "Total days a commodity was unavailable at a programme location." },
      { name: "Complete receipt rate", definition: "Share of survey responses indicating beneficiaries received the expected package." },
      { name: "Beneficiary satisfaction", definition: "Average survey satisfaction score for the relevant site, region or period." }
    ],
    gallery: [
      {
        src: "/project-images/ngo/dashboard-overview.png?v=updated-dashboard-20260701",
        alt: "NGO distribution overview dashboard screenshot",
        caption: "NGO distribution overview"
      },
      {
        src: "/project-images/ngo/dashboard-field-diagnostic.png",
        alt: "Field operations diagnostic dashboard screenshot",
        caption: "Field operations diagnostic"
      },
      {
        src: "/project-images/ngo/power-bi-model.png",
        alt: "NGO distribution Power BI model diagram",
        caption: "Power BI model diagram"
      }
    ],
    findings: [
      "Coverage performance varied across regions.",
      "Remote sites showed different delivery performance from urban sites.",
      "Commodity stockouts were concentrated rather than evenly distributed.",
      "Lowest-performing programme sites required individual review.",
      "Beneficiary access barriers added context that operational completion metrics alone did not capture.",
      "Technically completed delivery did not always mean adequate service."
    ],
    recommendations: [
      "Use different logistics assumptions for remote sites.",
      "Protect critical commodities with targeted safety stock.",
      "Create a site-level exception list combining coverage, timeliness and stockouts.",
      "Combine operational metrics with beneficiary feedback.",
      "Investigate weak sites individually rather than applying only programme-wide interventions."
    ],
    limitations: [
      "The data are synthetic.",
      "Planned units are used as a demonstration denominator.",
      "Real deployment would require verified beneficiary targets.",
      "Personally identifiable information would require strict protection.",
      "Household duplication and survey bias would need to be addressed.",
      "Programme context must guide interpretation."
    ],
    repository: siteConfig.projects.ngo.github,
    repositoryLinks: [
      { label: "Main GitHub repository", href: siteConfig.projects.ngo.github },
      { label: "SQL analysis", href: `${siteConfig.projects.ngo.github}/tree/main/sql` },
      { label: "DAX measures", href: `${siteConfig.projects.ngo.github}/tree/main/dax` },
      { label: "KPI definitions", href: `${siteConfig.projects.ngo.github}/tree/main/docs` },
      { label: "Management brief", href: `${siteConfig.projects.ngo.github}/tree/main/docs` },
      { label: "Dashboard screenshots", href: `${siteConfig.projects.ngo.github}/tree/main/images` }
    ]
  },
  {
    slug: "legal-case-risk-analytics",
    shortTitle: "Legal Case Risk Analytics",
    title: "Legal Case Risk Analytics: Turning Case Records into Decision-Ready Data",
    category: "Legal, Risk and Document Analytics",
    featured: true,
    summary:
      "Converted fictional case narratives, document registers and procedural histories into measurable indicators of evidence gaps, delay and review risk.",
    scale: [
      "1,100 fictional case files",
      "3,300 required-document records",
      "3,930 procedural events",
      "Six claim types",
      "Six procedural stages"
    ],
    tools: ["Power BI", "SQL", "DAX", "Power Query", "Document classification", "Evidence analysis", "Workflow analysis", "Transparent risk scoring"],
    filters: ["Legal analytics", "Power BI", "SQL"],
    businessQuestion:
      "Can unstructured legal case information be converted into measurable categories that reveal delay, evidence and liability risks?",
    supportedFinding:
      "Missing documents, duration and procedural burden can be converted into a transparent review queue for professional attention.",
    syntheticNotice: "The project contains no real clients, parties, cases, courts or confidential legal records.",
    overview:
      "A fictional legal team needed to determine which open files required immediate legal or administrative attention.",
    data: [
      "Case narratives, claim types, courts and filing dates",
      "Procedural stages, hearings, adjournments and case duration",
      "Damages claimed and award-to-claim indicators",
      "Required documents, missing evidence and evidence completeness",
      "Transparent review score and open-case priority classification"
    ],
    role: [
      "Designed the case taxonomy",
      "Converted narrative information into structured fields",
      "Developed evidence-completeness logic",
      "Created a transparent review score",
      "Built SQL analysis",
      "Defined DAX measures",
      "Designed a priority-review queue",
      "Created dashboard pages",
      "Produced ethical and confidentiality guidance"
    ],
    process: [
      "Standardise case references",
      "Structure narrative records",
      "Categorise claim types",
      "Connect document registers",
      "Connect procedural events",
      "Calculate evidence completeness",
      "Calculate duration and adjournment burden",
      "Create a transparent review score",
      "Build an open-case priority queue",
      "Validate dashboard outputs"
    ],
    gallery: [
      {
        src: "/project-images/legal/dashboard-overview.png?v=updated-dashboard-20260701",
        alt: "Legal case risk overview dashboard screenshot",
        caption: "Legal case risk overview"
      },
      {
        src: "/project-images/legal/dashboard-evidence-delay.png",
        alt: "Evidence and delay diagnostic dashboard screenshot",
        caption: "Evidence and delay diagnostic"
      },
      {
        src: "/project-images/legal/power-bi-model.png",
        alt: "Legal case risk Power BI model diagram",
        caption: "Power BI model diagram"
      }
    ],
    findings: [
      "Missing documents and evidence completeness were useful review-priority indicators.",
      "Risk concentration differed by claim type and procedural stage.",
      "Some claim types showed longer average duration than others.",
      "Adjournment burden helped identify files requiring workflow attention.",
      "Award-to-claim ratios needed careful interpretation rather than automatic ranking.",
      "High-risk open cases could be organised into a transparent review queue."
    ],
    recommendations: [
      "Perform evidence-completeness review during case intake.",
      "Create a transparent open-case review queue.",
      "Monitor older cases with repeated adjournments.",
      "Use claim-type duration benchmarks carefully.",
      "Keep legal professionals responsible for interpretation and decisions.",
      "Treat the score as a workflow tool, not a prediction of legal outcome."
    ],
    ethicalSafeguards: [
      "Legal privilege",
      "Role-based access",
      "Secure storage",
      "Data minimisation",
      "Audit logging",
      "Human review",
      "Protection of sensitive narratives",
      "Jurisdiction-specific privacy obligations"
    ],
    limitations: [
      "The data are fictional.",
      "The risk score is illustrative, not validated.",
      "Relationships are descriptive.",
      "Long duration can reflect complexity, strategy or court conditions.",
      "Award ratios do not determine case quality.",
      "The dashboard is designed to organise professional attention. It does not determine liability, recommend settlement or predict a judicial outcome."
    ],
    repository: siteConfig.projects.legal.github,
    repositoryLinks: [
      { label: "Main GitHub repository", href: siteConfig.projects.legal.github },
      { label: "SQL files", href: `${siteConfig.projects.legal.github}/tree/main/sql` },
      { label: "DAX measures", href: `${siteConfig.projects.legal.github}/tree/main/dax` },
      { label: "Ethical and confidentiality note", href: `${siteConfig.projects.legal.github}/tree/main/docs` },
      { label: "Management brief", href: `${siteConfig.projects.legal.github}/tree/main/docs` },
      { label: "Dashboard screenshots", href: `${siteConfig.projects.legal.github}/tree/main/images` }
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
