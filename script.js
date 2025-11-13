const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

const saved = localStorage.getItem('todos')
const todos = saved ? JSON.parse(saved) : [];


function saveTodos() {
    // save to local storage
    localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoNode(todo, index) {
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        //visual feedback
        textspan.style.textDecoration = todo.completed ? 'line-through' : '';
        saveTodos();
    })

    const textspan = document.createElement('span');
    textspan.textContent = todo.text;
    textspan.style.margin = '0 8px ';
    if (todo.completed) {
        textspan.style.textDecoration = 'line-through';
    }
    // double click event
    textspan.addEventListener('dblclick', () => {
        const newText = prompt('Edit todo', todo.text);
        if (newText !== null) {
            todo.text = newText.trim();
            textspan.textContent = todo.text;
            saveTodos();
        }
    });

    // delete todo button
    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete";
    delBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(delBtn);
    return li;
}

// render the whole list
function render() {
    list.innerHTML = '';
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);

        list.appendChild(node);
    });
}

function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    // push a new todo object
    todos.push({ text, completed: false });
    input.value = '';
    render();
    saveTodos();
}

addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});
render();
