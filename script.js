//  Part 1: Introduction 

// Task 0: First Script
console.log('Student: Akbota , Group: SE-2420');
alert('Hello, JavaScript World!');

// Task 1: Variables & Operators

const studentName = 'Akbota Karimolda';
const group = 'SE-2420';
let age = 20;              
const isStudent = true;    

let a = 10;
let b = 5;
console.log('a + b =', a + b);
console.log('a - b =', a - b);
console.log('a * b =', a * b);
console.log('a / b =', a / b);


console.log('Student: ' + studentName + ', Group: ' + group);
console.log(`Student: ${studentName} — Group: ${group}`);

//  Part 2: DOM Manipulation

document.addEventListener('DOMContentLoaded', function () {

  // Task 2: Changing Content
  const para = document.getElementById('changeable-paragraph');
  const btnChangeText = document.getElementById('btn-change-text');
  btnChangeText.addEventListener('click', function () {
    para.textContent = 'The paragraph text has been changed by JavaScript. Good job!';
    console.log('Paragraph text changed.');
  });

  // Task 3: Changing Styles
  const styleBox = document.getElementById('style-box');
  const btnChangeBg = document.getElementById('btn-change-bg');
  const btnChangeFont = document.getElementById('btn-change-font');


  const bgColors = ['#fffbdd', '#e6fffa', '#fff0f6', '#f0f9ff'];
  let bgIndex = 0;
  btnChangeBg.addEventListener('click', function () {
    bgIndex = (bgIndex + 1) % bgColors.length;
    styleBox.style.backgroundColor = bgColors[bgIndex];
  });

  btnChangeFont.addEventListener('click', function () {
    const currentSize = window.getComputedStyle(styleBox).fontSize;
    const sizeNumber = parseFloat(currentSize);
    styleBox.style.fontSize = (sizeNumber + 2) + 'px';
  });

  // Task 4: Creating & Removing Elements
  const itemList = document.getElementById('item-list');
  const btnAddItem = document.getElementById('btn-add-item');
  const btnRemoveItem = document.getElementById('btn-remove-item');
  let itemCounter = itemList.children.length;

  btnAddItem.addEventListener('click', function () {
    itemCounter++;
    const li = document.createElement('li');
    li.textContent = 'Item ' + itemCounter;
    itemList.appendChild(li);
  });

  btnRemoveItem.addEventListener('click', function () {
    if (itemList.lastElementChild) {
      itemList.removeChild(itemList.lastElementChild);
      itemCounter = Math.max(0, itemCounter - 1);
    }
  });

  //  Part 3: Events 

  // Task 5: Mouse Events
  const hoverBox = document.getElementById('hover-box');
  const originalBg = window.getComputedStyle(hoverBox).backgroundColor;
  hoverBox.addEventListener('mouseover', function () {
    hoverBox.style.backgroundColor = '#fde68a'; 
  });
  hoverBox.addEventListener('mouseout', function () {
    hoverBox.style.backgroundColor = originalBg;
  });

  // Task 6: Keyboard Events
  const liveInput = document.getElementById('live-input');
  const liveOutput = document.getElementById('live-output');
  liveInput.addEventListener('keyup', function (event) {
    liveOutput.textContent = liveInput.value;
  });

  // Task 7: Form Validation 
  const sampleForm = document.getElementById('sample-form');
  const formError = document.getElementById('form-error');
  sampleForm.addEventListener('submit', function (e) {
    e.preventDefault(); 
    formError.textContent = '';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const errors = [];
    if (!name) errors.push('Name is required.');
    if (!email) errors.push('Email is required.');
    if (!password) errors.push('Password is required.');
    if (errors.length) {
      formError.textContent = errors.join(' ');
      return;
    }
    formError.textContent = 'Form is valid.';
    formError.style.color = 'green';

    console.log('Form submitted with values:', { name, email, password });
  });

  //  Part 4: Mini Project — To-Do List 

  const taskInput = document.getElementById('task-input');
  const btnAddTask = document.getElementById('btn-add-task');
  const todoList = document.getElementById('todo-list');


  const tasks = [];

  function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      const textSpan = document.createElement('span');
      textSpan.className = 'todo-item-text';
      textSpan.textContent = task.text;
      if (task.completed) textSpan.classList.add('completed');

      
      const completeBtn = document.createElement('input');
      completeBtn.type = 'checkbox';
      completeBtn.checked = task.completed;
      completeBtn.addEventListener('change', () => {
        tasks[index].completed = completeBtn.checked;
        renderTasks();
      });

      
      const delBtn = document.createElement('button');
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        tasks.splice(index, 1);
        renderTasks();
      });

      li.appendChild(completeBtn);
      li.appendChild(textSpan);
      li.appendChild(delBtn);
      todoList.appendChild(li);
    });
  }

  btnAddTask.addEventListener('click', function () {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push({ text: text, completed: false });
    taskInput.value = '';
    renderTasks();
  });

  taskInput.addEventListener('keyup', function (e) {
    if (e.key === 'Enter') {
      btnAddTask.click();
    }
  });

  renderTasks();

}); 
