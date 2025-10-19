alert('Hello, JavaScript World!');

const nameStr = 'Sofia';
const items = 3;
const isStudent = true;

const a = 34, b = 43;
console.log('a + b =', a + b);
console.log('a - b =', a - b);
console.log('a * b =', a * b);
console.log('a / b =', a / b);
console.log('Hello, ' + nameStr + '! You have ' + items + ' items. Student: ' + isStudent);

const changep = document.getElementById('changep');
document.getElementById('changepbtn').onclick = () => {
    changep.textContent = 'October passed me by - girl in red';
};

const styleBox = document.getElementById('style-box');

document.getElementById('chbg').onclick = () => {
    styleBox.style.background = toggledBg ? '#f5f5f5' : '#ffeecf';
    toggledBg = !toggledBg;
};

document.getElementById('chfont').onclick = () => {
    const current = parseFloat(getComputedStyle(styleBox).fontSize);
    styleBox.style.fontSize = (current < 20 ? 20 : 14) + 'px';
};

const listItems = document.getElementById('listitems');
let itemCount = listItems.children.length;
document.getElementById('additem').onclick = () => {
    const li = document.createElement('li');
    li.textContent = 'New song ' + (++itemCount);
    listItems.appendChild(li);
};

document.getElementById('removeit').onclick = () => {
    if (listItems.lastElementChild) {
        listItems.removeChild(listItems.lastElementChild);
        itemCount--;
    }
};

// Hover box mouseover / out
const hoverBox = document.getElementById('hover'); // в HTML id="hover"
hoverBox.onmouseover = () => hoverBox.style.background = '#ffd6d6';
hoverBox.onmouseout = () => hoverBox.style.background = '#bacef3';

// Keyup live value
const keyUp = document.getElementById('keyup');
const keyValue = document.getElementById('kvalue');
keyUp.onkeyup = e => keyValue.textContent = e.target.value;

// Form validation
const simpleForm = document.getElementById('simpleform');
const errorForm = document.getElementById('errorform');
simpleForm.onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById('name-field').value.trim();
    const email = document.getElementById('email-field').value.trim();
    const password = document.getElementById('password-field').value.trim();

    if (!name || !email || !password) {
        errorForm.textContent = 'All fields are required.';
        return;
    }

    errorForm.style.color = 'green';
    errorForm.textContent = 'Form verified successfully';
    setTimeout(() => {
        errorForm.textContent = '';
        errorForm.style.color = '#b00020';
    }, 1500);
};

// To-do list
const taskInput = document.getElementById('taskinp');
const addTaskbtn = document.getElementById('addtask');
const taskUl1 = document.getElementById('ultasks');
const tasks = [];

function renderTasks() {
    taskUl1.innerHTML = '';
    tasks.forEach((t, i) => {
        const li = document.createElement('li');
        li.className = 'todo-item';

        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = t.done;

        const text = document.createElement('span');
        text.textContent = t.text;
        if (t.done) text.style.textDecoration = 'line-through';

        check.onchange = () => {
            t.done = check.checked;
            text.style.textDecoration = t.done ? 'line-through' : 'none';
        };

        const del = document.createElement('button');
        del.textContent = 'Delete';
        del.onclick = () => {
            tasks.splice(i, 1);
            renderTasks();
        };

        li.append(check, text, del);
        taskUl1.appendChild(li);
    });
}

addTaskbtn.onclick = () => {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push({text, done: false});
    taskInput.value = '';
    renderTasks();
};

taskInput.onkeyup = e => { if (e.key === 'Enter') addTaskbtn.click(); };
