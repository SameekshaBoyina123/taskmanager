React Task Manager Application – Documentation
1. Project Overview

The React Task Manager Application is a simple web application developed using React.js that helps users manage daily tasks efficiently. The application allows users to add tasks, delete tasks, and mark tasks as completed.

The main objective of this project is to demonstrate the use of React component-based architecture, state management using hooks, and local storage for data persistence.

Goals of the Project

Understand React fundamentals

Implement component-based UI design

Manage application state using React hooks

Store data using Local Storage

Build a responsive user interface

2. Setup Instructions

Follow these steps to run the project.

Step 1: Install Node.js

Download Node.js from:

https://nodejs.org

Install the LTS version.

Check installation:

node -v
npm -v
Step 2: Create React Application

Run the following command in terminal:

npx create-react-app react-task-manager
Step 3: Navigate to Project Folder
cd react-task-manager
Step 4: Install Dependencies
npm install
Step 5: Start the Application
npm start

Open browser:

http://localhost:3000
3. Code Structure

The project follows a modular component-based structure.

react-task-manager
│
├── public
│   └── index.html
│
├── src
│   ├── components
│   │   ├── TaskInput.js
│   │   ├── TaskList.js
│   │   └── TaskItem.js
│
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── package.json
└── README.md
Description of Files

App.js

Main component

Manages application state

Handles adding, deleting, and updating tasks

TaskInput.js

Allows users to enter new tasks

TaskList.js

Displays the list of tasks

TaskItem.js

Displays each individual task

4. React Concepts Used
1. Components

React applications are built using reusable components.

Example components used:

App Component

TaskInput Component

TaskList Component

TaskItem Component

2. JSX

JSX allows writing HTML-like code inside JavaScript.

Example:

<h1>Task Manager</h1>
3. useState Hook

Used to manage component state.

Example:

const [tasks, setTasks] = useState([]);

This stores the list of tasks.

4. useEffect Hook

Used to perform side effects such as saving tasks to local storage.

Example:

useEffect(() => {
localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
5. Props

Props are used to pass data between components.

Example:

<TaskInput addTask={addTask} />
5. State Management

The application uses React useState hook for managing tasks.

The tasks are stored in an array.

Example structure:

[
 {
   id: 1,
   text: "Study React",
   completed: false
 }
]

Operations performed:

Add task

Delete task

Toggle task completion

6. Data Persistence

The application uses Local Storage to save tasks so they remain after refreshing the page.

Example:

localStorage.setItem("tasks", JSON.stringify(tasks));

When the application loads:

const savedTasks = localStorage.getItem("tasks");
7. Component Architecture
Component Hierarchy
App
 ├── TaskInput
 └── TaskList
      └── TaskItem
Data Flow
App → TaskList → TaskItem
App → TaskInput

The App component manages the state and passes data to child components.

8. Technical Details
Algorithms Used

Add Task Algorithm

User enters task text

Create task object

Add object to tasks array

Update state

Delete Task Algorithm

Identify task ID

Filter tasks array

Remove matching ID

Update state

Toggle Completion Algorithm

Identify task ID

Update completed value

Update state

9. Visual Documentation

Include screenshots of the following:

1️⃣ Application homepage

2️⃣ Adding a new task

3️⃣ Task list display

4️⃣ Marking task as completed

5️⃣ Deleting a task

Example screenshot titles:

Figure 1: Task Manager Interface
Figure 2: Adding New Task
Figure 3: Completed Task Display
10. Testing Evidence
Test Case 1

Action: Add task
Expected Result: <img width="909" height="494" alt="image" src="https://github.com/user-attachments/assets/184ca3a2-ea6c-4341-8538-679333312a36" />


Test Case 2

Action: Mark task complete
Expected Result: <img width="916" height="484" alt="image" src="https://github.com/user-attachments/assets/70c46e4f-4cf4-4adc-af39-8d2d10057f45" />


Test Case 3

Action: Delete task
Expected Result:<img width="906" height="499" alt="image" src="https://github.com/user-attachments/assets/8741e1af-2b1a-47da-ab4f-ceb9b04f722f" />

11. Deployment Process

The application can be deployed using platforms such as Github.

Build the Application
npm run build
Deploy using Github

Go to https://github.com/SameekshaBoyina123/taskmanager/new/main

The application will be deployed online

12. Conclusion

The React Task Manager project demonstrates the fundamentals of React development including component-based architecture, state management using hooks, and client-side data persistence using local storage.

The project provides practical experience in building interactive user interfaces using modern JavaScript frameworks.
