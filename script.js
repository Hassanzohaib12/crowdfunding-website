let projects = JSON.parse(localStorage.getItem('projects')) || [];

function showForm() {
    document.getElementById('projectForm').style.display = 'block';
}
function hideForm() {
    document.getElementById('projectForm').style.display = 'none';
}

function addProject() {
    let title = document.getElementById('title').value;
    let desc = document.getElementById('desc').value;
    let goal = document.getElementById('goal').value;
    
    let newProject = {
        id: Date.now(),
        title, desc, goal,
        collected: 0
    };
    
    projects.push(newProject);
    localStorage.setItem('projects', JSON.stringify(projects));
    hideForm();
    displayProjects();
}

function donate(id) {
    let amount = prompt("Enter donation amount Rs:");
    if(amount) {
        let project = projects.find(p => p.id == id);
        project.collected += parseInt(amount);
        localStorage.setItem('projects', JSON.stringify(projects));
        displayProjects();
    }
}

function displayProjects() {
    let container = document.getElementById('projectsContainer');
    container.innerHTML = '';
    
    projects.forEach(p => {
        let percent = (p.collected / p.goal) * 100;
        container.innerHTML += `
            <div class="project-card">
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
                <p><b>Goal:</b> Rs. ${p.goal}</p>
                <p><b>Collected:</b> Rs. ${p.collected}</p>
                <div class="progress-bar">
                    <div class="progress" style="width:${percent}%"></div>
                </div>
                <button onclick="donate(${p.id})">Donate</button>
            </div>
        `;
    });
}

displayProjects(); 