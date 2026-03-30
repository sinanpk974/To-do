let inpu = document.getElementById("inp-box");
let addBtn = document.getElementById("add-btn");
let list = document.getElementById("list");
addBtn.addEventListener("click", addtask);

function addtask() {
  let task = inpu.value.trim();

  if (task === "") return;

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.textContent = task;

  let btnBox = document.createElement("div");
  btnBox.classList.add("btn-box");

  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");

  editBtn.addEventListener("click", () => {
   
    let updated = prompt("Edit your task:", span.textContent);

    if (updated !== null && updated.trim() !== "") {
      span.textContent = updated;
    }
  });

  let delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.classList.add("delete-btn");

  delBtn.addEventListener("click", () => {
    li.remove();
  });

  btnBox.appendChild(editBtn);
  btnBox.appendChild(delBtn);
  li.appendChild(span);
  li.appendChild(btnBox);
  list.appendChild(li);

  inpu.value = "";
}