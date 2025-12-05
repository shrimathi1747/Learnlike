let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function showTodos() {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        list.innerHTML += `
            <li class="${todo.completed ? "completed" : ""}">
                <span onclick="toggle(${index})">${todo.text}</span>

                <div class="actions">
                    <button onclick="editTodo(${index})">Edit</button>
                    <button onclick="deleteTodo(${index})" style="background:red;color:white;">
                        Delete
                    </button>
                </div>
            </li>
        `;
    });
}

function addTodo() {
    const input = document.getElementById("todo-input");
    const text = input.value.trim();

    if (text === "") return alert("Enter a task!");

    todos.push({ text, completed: false });
    saveTodos();
    input.value = "";
    showTodos();
}

function toggle(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    showTodos();
}

function editTodo(index) {
    const newText = prompt("Edit task:", todos[index].text);
    if (newText !== null && newText.trim() !== "") {
        todos[index].text = newText;
        saveTodos();
        showTodos();
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    showTodos();
}

showTodos();
