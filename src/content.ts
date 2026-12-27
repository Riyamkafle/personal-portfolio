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
  { id: 'visa', title: 'Regime-Aware Forecasting of Australian Student Visa Grant Rates: Evidence from Nepali Applicants', status: 'Independent research manuscript: completed, unpublished',
    text: 'An independent quantitative study of student visa grant-rate patterns among Nepali applicants, using official Australian Department of Home Affairs data.',
    details: [['Focus', 'Historical, quarterly and annual trends, applicant characteristics where the data supports it, changes in outcomes, forecasting and what these mean for student mobility.'], ['Data', 'Australian Department of Home Affairs visa statistics, BP0015.'], ['Abstract, questions, methods, findings and limitations', 'To be added from the final manuscript.']],
    links: [['Interactive dashboard', 'https://aus-visa-insight.reyamkafle.workers.dev/'], ['GitHub repository', 'https://github.com/Riyamkafle/australia-nepal-visa-analytics']], manuscript: true },
  { id: 'nea', title: 'Nepal Electricity Authority (NEA): Energy Data Analytics & Dashboard', status: 'Ongoing project: dashboard development',
    text: 'An independent applied analytics project on Nepal’s electricity sector, using historical analysis, structured data management and visualization.',
    details: [['So far', 'An annual baseline for FY2019/20 to 2024/25 from NEA reports.'], ['In progress', 'Interactive dashboard development.'], ['Planned', 'Adding 2026 flood data.'], ['Tools', 'Python, PostgreSQL, SQL, data visualization.']],
    links: [['GitHub repository', 'https://github.com/Riyamkafle/nea-nepal-flood-dashboard']], manuscript: false },
]

export const interests = ['International student mobility and migration', 'Applied econometrics and time-series forecasting', 'Quantitative policy analysis', 'Business intelligence and decision science', 'Public-sector data analytics', 'Information systems and institutional performance']
export const future = ['Evidence-based public policy', 'Data-driven institutional performance', 'Digital transformation in developing economies', 'Forecasting in public-sector decisions']
