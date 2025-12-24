const projects = [
  { title:"Sales Dashboard", tools:"Python, SQL, Power BI", link:"https://github.com/yourrepo" },
  { title:"Customer Churn Analysis", tools:"Python, Excel", link:"https://github.com/yourrepo2" },
  { title:"Power BI KPI Dashboard", tools:"Power BI", embed:true, embedLink:"https://app.powerbi.com/reportEmbed?reportId=YOUR_REPORT_ID" }
];

const container = document.getElementById("projectList");

projects.forEach(p => {
  let html = `<div class="project-card">
                <h3>${p.title}</h3>
                <p>${p.tools}</p>
                <a href="${p.link}" target="_blank">View Project</a>`;
  if(p.embed){
    html+=`<iframe src="${p.embedLink}" width="100%" height="400" frameborder="0"></iframe>`;
  }
  html+="</div>";
  container.innerHTML+=html;
});
