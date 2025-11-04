# 🧑‍💼 Profession Management System

A simple and interactive web-based Employee Management application built using **HTML**, **CSS**, and **JavaScript**.  
It allows users to **add**, **view**, and **delete** employee records dynamically — all in the browser without any backend.

---

## 🚀 Features

- ➕ Add new employees with **Name**, **Profession**, and **Age** fields  
- ❌ Delete employees from the list dynamically  
- ⚡ Real-time updates to employee count  
- 🟩 Success and 🟥 Error messages for better user feedback  
- 💅 Responsive and minimal black-themed UI  

---

## 🧱 Project Structure

```bash
Employee-Management/
│
├── index.html # Main HTML structure
├── styles.css # Styling for layout, colors, and design
└── script.js # Core JavaScript logic and DOM manipulation
```


---

## 🖥️ How It Works

1. Enter the employee details in the input fields:
   - Name  
   - Profession  
   - Age  

2. Click on **Add User**  
   - If any field is empty → shows a red **error message**  
   - If all fields are valid → shows a green **success message**

3. The added employees appear below with a **Delete User** button.

4. Click on **Delete User** to remove the selected employee.

---

## 📸 Screenshots (Optional)

> You can include screenshots here to showcase your UI.
> Example:
> ![Employee Management Screenshot](./screenshot.png)

---

## 🧠 Concepts Used

- **DOM Manipulation**
- **Event Handling**
- **Array Operations (map, filter)**
- **Dynamic Element Creation**
- **Conditional Rendering**

---

## 🪄 Key JavaScript Functions

| Function | Purpose |
|-----------|----------|
| `displayMessage()` | Displays success/error messages temporarily |
| `renderEmployees()` | Dynamically updates the employee list and numbering |
| `handleAddUser()` | Validates input and adds a new employee |
| `handleDeleteUser()` | Removes an employee using event delegation |

---

## ⚙️ Setup Instructions

1. Clone or download this repository  
   ```bash
   git clone https://github.com/Mech-Kal/professsion_mnagment_system
    ```

2. Open the project folder and run index.html in your browser.

That’s it! The app runs completely on the frontend — no server setup required.