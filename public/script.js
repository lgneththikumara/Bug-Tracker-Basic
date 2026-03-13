const bugForm = document.getElementById('bugForm');
const bugList = document.getElementById('bugList');

// Load bugs from localStorage when page loads
document.addEventListener('DOMContentLoaded', loadBugs);

bugForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('bugTitle').value;
    const description = document.getElementById('bugDescription').value;
    
    const bug = { title, description, id: Date.now() };
    
    addBugToDOM(bug);
    saveBugToStorage(bug);
    
    bugForm.reset();
});

// Function to display a bug in the DOM
function addBugToDOM(bug) {
    const li = document.createElement('li');
    li.innerHTML = `
        <div>
            <strong>${bug.title}</strong>
            <p>${bug.description}</p>
        </div>
        <button class="delete-btn" data-id="${bug.id}">Delete</button>
    `;
    bugList.appendChild(li);
}

// Function to save bug to localStorage
function saveBugToStorage(bug) {
    let bugs = JSON.parse(localStorage.getItem('bugs')) || [];
    bugs.push(bug);
    localStorage.setItem('bugs', JSON.stringify(bugs));
}

// Function to load bugs from localStorage
function loadBugs() {
    let bugs = JSON.parse(localStorage.getItem('bugs')) || [];
    bugs.forEach(bug => addBugToDOM(bug));
}

// Delete bug
bugList.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-btn')) {
        const id = e.target.getAttribute('data-id');
        e.target.parentElement.remove();
        removeBugFromStorage(id);
    }
});

function removeBugFromStorage(id) {
    let bugs = JSON.parse(localStorage.getItem('bugs')) || [];
    bugs = bugs.filter(bug => bug.id != id);
    localStorage.setItem('bugs', JSON.stringify(bugs));
}