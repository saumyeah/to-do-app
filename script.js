// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

  // --- 1. SELECT OUR ELEMENTS ---
  const taskInput = document.getElementById('task-input');
  const addTaskBtn = document.getElementById('add-task-btn');
  const taskList = document.getElementById('task-list');

  // --- 2. FUNCTION TO ADD A NEW TASK ---
  function addTask() {
    // Get the text from the input field and remove whitespace
    const taskText = taskInput.value.trim();

    // If the input is empty, do nothing
    if (taskText === '') {
      alert('Please enter a task.');
      return;
    }

    // Create a new list item (<li>)
    const li = document.createElement('li');
    
    // Create the task text span
    const taskTextSpan = document.createElement('span');
    taskTextSpan.textContent = taskText;
    
    // Create the delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn'; // Add a class for styling

    // Append the text and delete button to the list item
    li.appendChild(taskTextSpan);
    li.appendChild(deleteBtn);
    
    // Add the new list item to the task list (<ul>)
    taskList.appendChild(li);

    // Clear the input field for the next task
    taskInput.value = '';
  }

  // --- 3. ADD EVENT LISTENERS ---
  
  // Add a task when the "Add" button is clicked
  addTaskBtn.addEventListener('click', addTask);

  // Also add a task when the "Enter" key is pressed in the input field
  taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // Event listener for actions on the task list (for completing and deleting tasks)
  // We listen on the parent `<ul>` to handle clicks on items that are added dynamically
  taskList.addEventListener('click', (event) => {
    // Check if the clicked item was a task's text
    if (event.target.tagName === 'SPAN') {
      // Toggle the 'completed' class on the parent <li>
      event.target.parentElement.classList.toggle('completed');
    }

    // Check if the clicked item was a delete button
    if (event.target.classList.contains('delete-btn')) {
      // Get the parent <li> and remove it from the list
      const li = event.target.parentElement;
      taskList.removeChild(li);
    }
  });

});