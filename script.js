// Project Data
const projectsData = [
    {
        title: "Nepal Election Analysis 2022",
        link: "https://github.com/Riyamkafle/Nepal-Election-Analysis_2022",
        description: "Data analysis on Nepal election trends using Python"
    },
    {
        title: "DHS Family Planning Analysis",
        link: "https://github.com/Riyamkafle/DHS-Family-Planning-Analysis-Python",
        description: "Statistical analysis of DHS dataset"
    },
    {
        title: "Amazon Sales Analysis",
        link: "https://github.com/Riyamkafle/Python_Amazon_Sales_Analysis",
        description: "Sales insights using Python and data visualization"
    },
    {
        title: "Aarambha Hospital Analysis",
        link: "https://github.com/Riyamkafle/Aarambha_hospital_analysis",
        description: "Healthcare data analysis project"
    },
    {
        title: "Ola Data Analysis",
        link: "https://github.com/Riyamkafle/ola-data-analysis",
        description: "Ride data analysis and trends"
    },
    {
        title: "Power BI Dashboard",
        link: "https://github.com/Riyamkafle/power_bi-dashboard",
        description: "Interactive dashboard project"
    }
];

// Render Projects
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = projectsData.map((project, index) => `
        <div class="project-card" key="${index}">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-links">
                <a href="${project.link}" target="_blank" rel="noopener">View Repository</a>
            </div>
        </div>
    `).join('');
}

// Initialize Projects on Page Load
document.addEventListener('DOMContentLoaded', renderProjects);




