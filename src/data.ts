export const profile = {
  name: 'Riyam Kafle',
  email: 'reyamkafle@gmail.com',   // add your email
  resume: '',  // put resume.pdf in public/ and write '/resume.pdf'
  linkedin: 'https://www.linkedin.com/in/riyam-kafle-5a92311a8/',
  github: 'https://github.com/Riyamkafle',
}

const gh = (repo: string) => `${profile.github}/${repo}`

export type Project = { title: string; text: string; tags: string[]; code: string; live?: string }

export const featured: Project[] = [
  { title: 'Australia Student Visa Intelligence', text: 'Analytics on Australian student visas for Nepali applicants, using Department of Home Affairs data.', tags: ['Django', 'PostgreSQL', 'Python'], code: gh('australia-nepal-visa-analytics'), live: 'https://aus-visa-insight.reyamkafle.workers.dev/' },
  { title: 'NEA Nepal Electricity Baseline', text: 'Annual baseline for FY2019/20 to 2024/25 from NEA reports, designed to take 2026 flood data.', tags: ['Python', 'SQL'], code: gh('nea-nepal-flood-dashboard') },
  { title: 'Aarambha Hospital Dashboard', text: 'Patient data, billing vs insurance, bed occupancy and diagnosis frequency.', tags: ['Power BI', 'DAX', 'Excel'], code: gh('Aarambha_hospital_analysis') },
  { title: 'DHS Family Planning Analysis', text: 'Modern contraceptive use among married women aged 15–49, using survey sampling weights.', tags: ['Python', 'Pandas'], code: gh('DHS-Family-Planning-Analysis-Python') },
]

export const more: Project[] = [
  { title: 'Nepal Election Analysis 2022', text: 'Vote share, seats and representation.', tags: ['Python', 'SQL'], code: gh('Nepal-Election-Analysis_2022') },
  { title: 'Amazon Sales Analysis', text: 'Data cleaning and sales trends.', tags: ['Python'], code: gh('Python_Amazon_Sales_Analysis') },
  { title: 'OLA Data Analysis', text: 'Trip, revenue and operations patterns.', tags: ['Python', 'SQL'], code: gh('ola-data-analysis') },
  { title: 'Power BI Dashboards', text: 'Data modelling and DAX reporting.', tags: ['Power BI'], code: gh('power_bi-dashboard') },
]

export const services = [
  ['Requirements and BRDs', 'Gathering business needs and turning them into clear documents.'],
  ['Client and technical support', 'Linking clients with technical teams and resolving issues.'],
  ['BI and analytics', 'SQL, Python and Power BI from raw data to dashboard.'],
  ['Research', 'Evidence-based work on policy, migration and public data.'],
]

export const duties = [
  'Gather and analyze client business requirements',
  'Prepare BRDs and technical documentation',
  'Provide technical support to clients',
  'Take part in business discussions and negotiations',
]

export const skills = {
  Business: 'Requirements gathering, BRDs, technical documentation, negotiation, client communication',
  'Data and BI': 'SQL, PostgreSQL, Python, R, Power BI, DAX, Tableau, Excel',
  Web: 'Django, Django REST Framework',
}

export const education = [
  'BCA, Nihareeka College of IT and Management, Tribhuvan University (2024)',
  'Higher Secondary, Sukuna Multiple Campus (2019)',
  'Certifications: Advanced Data Analytics (2024), Tableau & Power BI (2023)',
]
