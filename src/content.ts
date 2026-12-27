export type Article = {
  title: string; description: string; category: string; tags: string[]
  date?: string; readingTime?: string; cover?: string; content?: string[]
  references?: { label: string; url: string }[]
}

export const categories = ['Business Intelligence & Data Analytics', 'Technology & Information Systems', 'International Education & Migration Analytics', 'Research & Statistical Methods', 'Digital Transformation & Business Operations']

// Add content to an article to publish it. Without content it shows "Coming Soon".
export const articles: Article[] = [
  { title: 'From Raw Data to Business Intelligence', description: 'Understanding the journey from data to decisions.', category: categories[0], tags: ['BI', 'Decisions'] },
  { title: 'Nepal’s Student Visa Trends Through Australian Government Data', description: 'What official figures can and cannot tell us.', category: categories[2], tags: ['Visas', 'Open data'] },
  { title: 'Business Intelligence and Organizational Performance', description: 'The role of reporting and KPIs in improving how organizations work.', category: categories[4], tags: ['KPIs', 'Reporting'] },
  { title: 'Why Data Quality Matters in Quantitative Research', description: 'How data problems shape what we can conclude.', category: categories[3], tags: ['Data quality'] },
  { title: 'Time-Series Analysis and Forecasting with Real-World Data', description: 'Exploring patterns over time and the limits of prediction.', category: categories[3], tags: ['Forecasting'] },
]

export const domains = [
  { icon: '▥', title: 'Business Intelligence & Decision Analytics', level: 'Professional exposure', text: 'Turning operational data into information that supports planning, monitoring and better decisions.', topics: ['KPI monitoring', 'MIS reporting', 'Sales and operational analytics', 'Performance measurement', 'Data visualization'] },
  { icon: '✈', title: 'International Education & Migration Analytics', level: 'Independent research', text: 'Exploring student mobility and visa outcomes through public government datasets.', topics: ['Student mobility', 'Australian visa trends', 'Grant and refusal analysis', 'Migration data', 'Education policy', 'Forecasting'], link: '#visa', linkText: 'Explore related work' },
  { icon: '⚙', title: 'Information Systems & Business Operations', level: 'Professional exposure', text: 'How software, workflows and information systems support operations. I have had exposure to CRM, HRMS, FIMS, FAMS and recruitment automation.', topics: ['Process analysis', 'CRM systems', 'Requirements gathering', 'Workflow automation', 'Enterprise systems', 'Documentation'] },
  { icon: '⚡', title: 'Energy & Public Infrastructure Analytics', level: 'Ongoing project', text: 'Using historical electricity-sector data to better understand public infrastructure.', topics: ['Electricity analytics', 'Historical energy data', 'Infrastructure indicators', 'SQL data management', 'Trend analysis'], link: '#nea', linkText: 'Explore related work' },
  { icon: '✚', title: 'Healthcare & Health Information Systems', level: 'Developing interest', text: 'An area I am learning about: how information systems and analytics can support healthcare institutions.', topics: ['Hospital information systems', 'Healthcare operations', 'Performance indicators', 'Healthcare analytics', 'Digital health'], link: 'https://github.com/Riyamkafle/Aarambha_hospital_analysis', linkText: 'View a practice analysis' },
  { icon: '∑', title: 'Quantitative Research & Applied Statistics', level: 'Developing through research', text: 'Applying statistical thinking to real-world questions, with care about data quality.', topics: ['Quantitative research', 'Exploratory analysis', 'Time series', 'Forecasting', 'Evaluation', 'Methodology'], link: '#research', linkText: 'Explore related work' },
]

export const projects = [
  { id: 'visa', title: 'Structural Breaks and Short-Term Forecasts of Australian Student Visa Grant Rates for Nepali Applicants, 2005 to 2026', status: 'Independent research manuscript: completed, unpublished',
    text: 'A study of quarterly student visa grant rates for Nepali applicants over 84 quarters (2005Q3 to 2026Q2), asking when the rate shifted and whether policy dates improve short-term forecasts.',
    details: [
      ['Abstract', 'Structural break analysis selects three breaks in the aggregate series, near 2008Q4, 2010Q4 and 2022Q2. The aggregate grant rate fell to 48.9% in 2026Q1 and partly recovered to 55.2% in 2026Q2. The results describe timing and forecast performance, not causal effects.'],
      ['Research questions', 'Where are the structural breaks and how do they align with policy changes? Do regime-aware models forecast better than standard benchmarks? Does this differ onshore and offshore? How well do the prediction intervals perform?'],
      ['Data', 'Department of Home Affairs Student visa program dataset on data.gov.au, release locked at 31 October 2026.'],
      ['Methods', 'Bai-Perron break analysis, regime-aware ARIMA compared with seasonal naive, ETS and Auto-ARIMA (the last two for the aggregate series only), expanding-window backtesting and Diebold-Mariano tests, in R.'],
      ['Key findings', 'The regime-aware model had the lowest aggregate mean absolute error at one, three and four quarters, but no difference stayed significant after correction. Against seasonal naive, a weak benchmark, it remained significantly better at two of four horizons both onshore and offshore. In early 2026 offshore rates were about 34 to 35% and onshore near 80%. No model reached nominal interval coverage.'],
      ['Limitations', 'Aggregate counts cannot predict an individual outcome. Policy timing does not show causation. The sample is small and some breaks are unexplained or sensitive to specification.'],
    ],
    links: [['Interactive dashboard (descriptive)', 'https://aus-visa-insight.reyamkafle.workers.dev/'], ['Dashboard code', 'https://github.com/Riyamkafle/australia-nepal-visa-analytics']], manuscript: true },
  { id: 'nea', title: 'Nepal Electricity Authority (NEA): Energy Data Analytics & Dashboard', status: 'Ongoing project: dashboard development',
    text: 'An independent applied analytics project on Nepal’s electricity sector, using historical analysis, structured data management and visualization.',
    details: [['So far', 'An annual baseline for FY2019/20 to 2024/25 from NEA reports.'], ['In progress', 'Interactive dashboard development.'], ['Planned', 'Adding 2026 flood data.'], ['Tools', 'Python, PostgreSQL, SQL, data visualization.']],
    links: [['GitHub repository', 'https://github.com/Riyamkafle/nea-nepal-flood-dashboard']], manuscript: false },
]

export const interests = ['International student mobility and migration', 'Applied econometrics and time-series forecasting', 'Quantitative policy analysis', 'Business intelligence and decision science', 'Public-sector data analytics', 'Information systems and institutional performance']
export const future = ['Evidence-based public policy', 'Data-driven institutional performance', 'Digital transformation in developing economies', 'Forecasting in public-sector decisions']

export const hr = [
  { id: 'people', title: 'People: HR and payroll', text: 'I think of HR software as following one person’s journey: hiring, onboarding, attendance, leave, pay, appraisal and exit. When those steps live in separate files, small errors travel all the way to the salary sheet.', points: ['Recruitment and onboarding', 'Attendance and leave', 'Payroll and self-service', 'Appraisal and exit'] },
  { id: 'nepal', title: 'Designing for Nepal', text: 'Software built elsewhere often treats local rules as an afterthought. In Nepal, the Labour Act, income tax, SSF, PF and CIT shape the requirements, so I want them discussed at the start of a project, not patched in later.', points: ['Labour Act', 'TDS', 'SSF, PF and CIT', 'Multi-branch rules'] },
  { id: 'property', title: 'Property: assets and inventory', text: 'An asset has a life too. It is bought, assigned, moved, repaired, depreciated and retired. Good records answer where it is, who holds it and what it is worth.', points: ['Procurement', 'Assignment and transfer', 'Depreciation', 'Disposal'] },
  { id: 'process', title: 'Process: approvals and documents', text: 'Many delays hide between steps: a memo waiting on a desk or an approval with no backup person. I like to map the real route first, then automate it.', points: ['Memos and documents', 'Multi-level approvals', 'Online recruitment', 'Workflow visibility'] },
  { id: 'connect', title: 'Connected systems', text: 'HR data rarely stays in one place. It may need to reach attendance devices, banks, accounting software and payment services, so asking about integration early saves rework.', points: ['Biometric devices', 'Banking and accounting', 'ERP', 'APIs'] },
]
