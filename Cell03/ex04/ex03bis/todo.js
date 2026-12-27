const $list = $("#ft_list");
const key = "todos_bis=";

function saveList() {
    const todos = $list.children().map(function () {
        return $(this).text();
    }).get();
    const value = encodeURIComponent(JSON.stringify(todos));
    document.cookie = key + value + "; max-age=31536000; path=/";
}

function createTodo(text) {
    return $("<div></div>").text(text).on("click", function () {
        if (confirm("Do you want to remove this TO DO?")) {
            $(this).remove();
            saveList();
        }
    });
}

function loadList() {
    const cookie = document.cookie.split("; ").find(function (row) {
        return row.startsWith(key);
    });
    if (!cookie) {
        return;
    }
    const todos = JSON.parse(decodeURIComponent(cookie.substring(key.length)));
    todos.forEach(function (text) {
        $list.append(createTodo(text));
    });
}

$("#new").on("click", function () {
    const text = prompt("New TO DO:");
    if (text && text.trim() !== "") {
        $list.prepend(createTodo(text.trim()));
        saveList();
    }
});

loadList();