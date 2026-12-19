
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remainingCount = document.getElementById("remainingCount");
const deleteCompleted = document.getElementById("deleteCompleted");

const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

// إضافة مهمة جديدة
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("يرجى كتابة المهمة أولاً!");
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    renderTasks();
});

// عرض المهام على الصفحة
function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // مربع تحديد المهمة
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "تحديد المهمة كمكتملة");

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        // نص المهمة
        const span = document.createElement("span");

        span.className = "task-text";
        span.textContent = task.text;

        // زر حذف المهمة
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-task";
        deleteButton.textContent = "✕";
        deleteButton.setAttribute("aria-label", "حذف المهمة");

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    updateRemainingCount();

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";
}

// تغيير حالة المهمة
function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;

    });

    renderTasks();
}

// حذف مهمة واحدة
function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    renderTasks();
}

// تحديث عدد المهام المتبقية
function updateRemainingCount() {

    const remaining = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    remainingCount.textContent = remaining;
}

// تصفية المهام
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();

    });

});

// حذف جميع المهام المكتملة
deleteCompleted.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    renderTasks();

});

// عرض الحالة الابتدائية
renderTasks();
