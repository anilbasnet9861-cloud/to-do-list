// DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const currentDate = document.getElementById('currentDate');
const completedCount = document.getElementById('completedCount');
const remainingCount = document.getElementById('remainingCount');

// Task array to store all tasks
let tasks = [];

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', function() {
    displayCurrentDate();
    loadTasksFromStorage();
    renderTasks();
    updateCounters();
});

// Display current date in a nice format
function displayCurrentDate() {
    const today = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    currentDate.textContent = today.toLocaleDateString('en-US', options);
}

// Add new task function
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Validate input
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create new task object
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add task to array
    tasks.push(newTask);
    
    // Clear input field
    taskInput.value = '';
    
    // Save to localStorage and update display
    saveTasksToStorage();
    renderTasks();
    updateCounters();
    
    // Focus back to input for better UX
    taskInput.focus();
}

// Render all tasks in the list
function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<div class="task-item" style="text-align: center; color: #6B7280; font-style: italic;">No tasks yet. Add your first task above!</div>';
        return;
    }
    
    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });
}

// Create individual task element
function createTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
    taskDiv.dataset.id = task.id;
    
    taskDiv.innerHTML = `
        <div class="task-text">${escapeHtml(task.text)}</div>
        <div class="task-buttons">
            <button class="complete-btn ${task.completed ? 'completed' : ''}" onclick="toggleTask(${task.id})">
                ${task.completed ? 'Undo' : 'Complete'}
            </button>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        </div>
    `;
    
    return taskDiv;
}

// Toggle task completion status
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
        updateCounters();
    }
}

// Delete task function
function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasksToStorage();
        renderTasks();
        updateCounters();
    }
}

// Update task counters
function updateCounters() {
    const completed = tasks.filter(task => task.completed).length;
    const remaining = tasks.filter(task => !task.completed).length;
    
    completedCount.textContent = completed;
    remainingCount.textContent = remaining;
}

// Save tasks to localStorage
function saveTasksToStorage() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasksFromStorage() {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
        try {
            tasks = JSON.parse(savedTasks);
        } catch (error) {
            console.error('Error loading tasks from localStorage:', error);
            tasks = [];
        }
    }
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event listeners
addTaskBtn.addEventListener('click', addTask);

// Allow adding tasks with Enter key
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Add some sample tasks if no tasks exist (for first-time users)
function addSampleTasks() {
    if (tasks.length === 0) {
        const sampleTasks = [
            { id: Date.now(), text: 'Welcome to your To-Do List!', completed: false, createdAt: new Date().toISOString() },
            { id: Date.now() + 1, text: 'Click "Complete" when you finish a task', completed: false, createdAt: new Date().toISOString() },
            { id: Date.now() + 2, text: 'Use "Delete" to remove unwanted tasks', completed: false, createdAt: new Date().toISOString() }
        ];
        tasks = sampleTasks;
        saveTasksToStorage();
        renderTasks();
        updateCounters();
    }
}

// Add sample tasks after a short delay for first-time users
setTimeout(addSampleTasks, 1000);
