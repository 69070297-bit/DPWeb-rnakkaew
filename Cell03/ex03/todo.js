const list = document.getElementById("ft_list");
const newButton = document.getElementById("new");

function saveList() {
    const todos = Array.from(list.children, function (item) {
        return item.textContent;
    });
    const value = encodeURIComponent(JSON.stringify(todos));
    document.cookie = "todos=" + value + "; max-age=31536000; path=/";
}

function createTodo(text) {
    const item = document.createElement("div");
    item.textContent = text;
    item.addEventListener("click", function () {
        if (confirm("Do you want to remove this TO DO?")) {
            item.remove();
            saveList();
        }
    });
    return item;
}

function loadList() {
    const cookie = document.cookie.split("; ").find(function (row) {
        return row.startsWith("todos=");
    });
    if (!cookie) {
        return;
    }
    const todos = JSON.parse(decodeURIComponent(cookie.substring(6)));
    todos.forEach(function (text) {
        list.appendChild(createTodo(text));
    });
}

newButton.addEventListener("click", function () {
    const text = prompt("New TO DO:");
    if (text && text.trim() !== "") {
        list.prepend(createTodo(text.trim()));
        saveList();
    }
});

loadList();
