const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    window.onload = () => {
      let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      savedTasks.forEach(task => addTaskToDOM(task.text, task.completed));
    };

    function addTask() {
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      addTaskToDOM(taskText, false);
      saveTasks();
      taskInput.value = "";
    }

    function addTaskToDOM(text, completed) {
      const li = document.createElement("li");
      if (completed) li.classList.add("completed");
      li.innerHTML = `
        <span>${text}</span>
        <div class="actions">
          <button class="complete" onclick="toggleComplete(this)">✔</button>
          <button class="delete" onclick="deleteTask(this)">✖</button>
        </div>
      `;
      taskList.appendChild(li);
    }

    function toggleComplete(btn) {
      const li = btn.parentElement.parentElement;
      li.classList.toggle("completed");
      saveTasks();
    }

    function deleteTask(btn) {
      const li = btn.parentElement.parentElement;
      li.remove();
      saveTasks();
    }

    function saveTasks() {
      const tasks = [];
      document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
          text: li.querySelector("span").innerText,
          completed: li.classList.contains("completed")
        });
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }