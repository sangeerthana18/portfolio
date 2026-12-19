console.log("script.js is running");
const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("nav");
menuToggle.addEventListener("click",function(){
    nav.classList.toggle("open");
});
const projects=[
    {title:"Personal Portfolio Website",
     description:"A one-page portfolio built with semantic HTML and CSS and JavaScript.",
     tags:["HTML/CSS","JavaScript"],
     link:"https://github.com/sangeerthana18/portfolio"},
    {title:"Python Calculator",
     description:"A command-line calculator with input validation and error handling.",
     tags:["Python"],
     link:"https://github.com/sangeerthana18/python-calculator"},
    {title:"Python To-Do-List",
     description:"A command-line task manager to add, complete and delete tasks.",
     tags:["Python"],
     link:"https://github.com/sangeerthana18/python-todo"}];
const container=document.querySelector("#project-list");
function renderProjects(list){
    const cards=list.map(function(project){
        return `<article class="project-card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}"target="_blank"rel="noopener">View Project</a>
        </article>
        `;
    });
        container.innerHTML=cards.join("");
    }
const filterButtons=document.querySelectorAll(".filter-btn");
filterButtons.forEach(function(button){
    button.addEventListener("click",function(){
        const selected=button.dataset.filter;
        if(selected=="All"){
            renderProjects(projects);
        }else{
            const filtered=projects.filter(function(project){
                return project.tags.includes(selected);
            });
            renderProjects(filtered);
        }
    });
});
renderProjects(projects);
           
            




