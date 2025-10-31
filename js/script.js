// Ambil elemen dari HTML
const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const todoList = document.getElementById("todo-list");
const filterSelect = document.getElementById("filter-todo");
const clearAllBtn = document.getElementById("clear-all-btn");

// Fungsi tambah To-Do
function addTodo() {
  const text = todoInput.value.trim();
  const date = todoDate.value;

  if (text === "") {
    alert("Silakan isi nama To-Do terlebih dahulu!");
    return;
  }

  // Buat elemen list baru
  const li = document.createElement("li");
  li.classList.add(
    "flex",
    "justify-between",
    "items-center",
    "bg-gray-100",
    "p-2",
    "rounded",
    "mb-2",
    "pending"
  );

  // Konten To-Do (teks + tanggal)
  const todoText = document.createElement("span");
  todoText.innerHTML = `${text} <small class="text-gray-500">(${date || "Tanpa tanggal"})</small>`;

  // Tombol ubah status
  const statusBtn = document.createElement("button");
  statusBtn.textContent = "Selesai";
  statusBtn.classList.add("bg-green-500", "text-white", "px-2", "py-1", "rounded");
  statusBtn.addEventListener("click", () => toggleStatus(li, statusBtn));

  // Tambahkan elemen ke li
  li.appendChild(todoText);
  li.appendChild(statusBtn);
  todoList.appendChild(li);

  // Reset input
  todoInput.value = "";
  todoDate.value = "";
}

// Fungsi ubah status To-Do
function toggleStatus(li, button) {
  if (li.classList.contains("completed")) {
    li.classList.remove("completed");
    li.classList.add("pending");
    button.textContent = "Selesai";
    button.classList.remove("bg-gray-500");
    button.classList.add("bg-green-500");
  } else {
    li.classList.remove("pending");
    li.classList.add("completed");
    button.textContent = "Belum Selesai";
    button.classList.remove("bg-green-500");
    button.classList.add("bg-gray-500");
  }
}

// Fungsi filter
filterSelect.addEventListener("change", () => {
  const filter = filterSelect.value;
  const todos = document.querySelectorAll("#todo-list li");

  todos.forEach(li => {
    switch (filter) {
      case "all":
        li.style.display = "flex";
        break;
      case "completed":
        li.style.display = li.classList.contains("completed") ? "flex" : "none";
        break;
      case "pending":
        li.style.display = li.classList.contains("pending") ? "flex" : "none";
        break;
    }
  });
});

// Fungsi hapus semua To-Do
clearAllBtn.addEventListener("click", () => {
  if (confirm("Hapus semua To-Do?")) {
    todoList.innerHTML = "";
  }
});