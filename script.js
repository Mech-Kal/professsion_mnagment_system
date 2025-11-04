// Array to hold employee objects
let employees = [];
let nextId = 1; // Used to generate a unique ID for each employee

const nameInput = document.getElementById('name');
const professionInput = document.getElementById('profession');
const ageInput = document.getElementById('age');
const addUserBtn = document.getElementById('addUserBtn');
const messageDiv = document.getElementById('message');
const employeesListDiv = document.getElementById('employeesList');
const employeeCountDiv = document.getElementById('employeeCount');

// Function to display the error/success message
const displayMessage = (text, type) => {
    messageDiv.textContent = `${type.toUpperCase()} : ${text}`;
    messageDiv.className = `message ${type}`;
    // Clear the message after 3 seconds
    setTimeout(() => {
        messageDiv.textContent = '';
        messageDiv.className = 'message';
    }, 3000);
};

// Function to map the array and display the employees
const renderEmployees = () => {
    employeesListDiv.innerHTML = ''; // Clear the current list

    if (employees.length === 0) {
        employeeCountDiv.textContent = 'You have 0 Employees.';
        return;
    }

    employeeCountDiv.textContent = ''; // Clear "You have 0 Employees" if there are employees

    employees.forEach((employee, index) => {
        const employeeCard = document.createElement('div');
        employeeCard.className = 'employee-card';
        employeeCard.setAttribute('data-id', employee.id); // Store ID for deletion

        employeeCard.innerHTML = `
            <div class="employee-info">
                <span>${index + 1}.</span>
                <span>Name : ${employee.name}</span>
                <span>Profession: ${employee.profession}</span>
                <span>Age:${employee.age}</span>
            </div>
            <button class="delete-btn" data-id="${employee.id}">Delete User</button>
        `;

        employeesListDiv.appendChild(employeeCard);
    });
};

// 1. Add Employee Handler
const handleAddUser = () => {
    const name = nameInput.value.trim();
    const profession = professionInput.value.trim();
    const age = ageInput.value.trim();

    // Part 2: Show Error Message if fields are empty
    if (!name || !profession || !age) {
        displayMessage('Please Make sure All the fields are filled before adding in an employee !', 'error');
        return;
    }

    // Part 4: Append object and generate unique ID
    const newEmployee = {
        id: nextId++,
        name,
        profession,
        age: Number(age) // Ensure age is a number
    };

    employees.push(newEmployee);

    // Part 3: Show Success Message
    displayMessage('Employee Added!', 'success');

    // Clear inputs
    nameInput.value = '';
    professionInput.value = '';
    ageInput.value = '';

    // Part 5: Mapping of Added Employees
    renderEmployees();
};

// 6. Delete User Handler (Event Delegation on the list container)
const handleDeleteUser = (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const idToDelete = Number(e.target.getAttribute('data-id'));
        
        // Remove object from the array
        employees = employees.filter(employee => employee.id !== idToDelete);

        // Remove the corresponding div from the DOM
        e.target.closest('.employee-card').remove(); 
        
        // Re-render to update the index numbering (1., 2., 3., etc.) and 'You have 0 Employees' message
        renderEmployees(); 
    }
};

// Event Listeners
addUserBtn.addEventListener('click', handleAddUser);
employeesListDiv.addEventListener('click', handleDeleteUser);

// Initial rendering to show "You have 0 Employees."
renderEmployees();