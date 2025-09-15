const addButton = document.querySelector(".add");
const removeButton = document.querySelector(".delete");
const works = document.querySelector(".worksdiv");
const todo = document.querySelector(".tododiv");
const compelte = document.querySelector(".complatediv");
const modal = document.querySelector(".modal");
const input = document.querySelector("input");
const cancel = document.querySelector(".cancel");
const done = document.querySelector(".done");

const showModal = () => {
  modal.classList.remove("hidden");
  input.focus();
};
const closeModal = () => {
  modal.classList.add("hidden");
};
const show = () => {
  const dataa = JSON.parse(localStorage.getItem("dataa")) || {
    works: [],
    todo: [],
    compelte: [],
  };
  works.innerHTML = "";
  todo.innerHTML = "";
  compelte.innerHTML = "";
  dataa.works?.forEach((x) => {
    works.insertAdjacentHTML(
      "beforeend",
      `
      <span draggable="true">${x}</span>
    `
    );
  });
  dataa.todo?.forEach((x) => {
    todo.insertAdjacentHTML(
      "beforeend",
      `
      <span draggable="true">${x}</span>
    `
    );
  });
  dataa.compelte?.forEach((x) => {
    compelte.insertAdjacentHTML(
      "beforeend",
      `
      <span draggable="true">${x}</span>
    `
    );
  });
  drag();
};
const local = (value, section) => {
  let dataa = JSON.parse(localStorage.getItem("dataa")) || {
    works: [],
    todo: [],
    compelte: [],
  };
  dataa[section]?.push(value);
  localStorage.setItem("dataa", JSON.stringify(dataa));
};
const remove = (value, section) => {
  let dataa = JSON.parse(localStorage.getItem("dataa")) || {
    works: [],
    todo: [],
    compelte: [],
  };
  const index = dataa[section]?.findIndex((x) => {
    return x == value;
  });
  if (index >= 0) dataa[section]?.splice(index, 1);
  localStorage.setItem("dataa", JSON.stringify(dataa));
};
const drag = () => {
  const spans = document.querySelectorAll("span");
  spans.forEach((span) => {
    span.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("name", span.innerHTML);
    });
  });
};
const rb = () => {
  if (removeButton.className.includes("red")) {
    removeButton.classList.remove("red");
    const spans = document.querySelectorAll("span");
    spans.forEach((span) => {
      span.classList.remove("redtext");
      span.removeEventListener("click", () => {
        remove(span.innerHTML, "todo");
        remove(span.innerHTML, "works");
        remove(span.innerHTML, "compelte");
        show();
      });
    });
  } else {
    removeButton.classList.add("red");
    const spans = document.querySelectorAll("span");
    spans.forEach((span) => {
      span.classList.add("redtext");
      span.addEventListener("click", () => {
        remove(span.innerHTML, "todo");
        remove(span.innerHTML, "works");
        remove(span.innerHTML, "compelte");
        show();
        removeButton.classList.remove("red");
      });
    });
  }
};
works.addEventListener("drop", (event) => {
  const value = event.dataTransfer.getData("name");
  event.preventDefault();
  remove(value, "todo");
  remove(value, "compelte");
  remove(value, "works");
  local(value, "works");
  show();
});
todo.addEventListener("drop", (event) => {
  const value = event.dataTransfer.getData("name");
  event.preventDefault();
  remove(value, "todo");
  remove(value, "compelte");
  remove(value, "works");
  local(value, "todo");
  show();
});
compelte.addEventListener("drop", (event) => {
  const value = event.dataTransfer.getData("name");
  event.preventDefault();
  remove(value, "todo");
  remove(value, "compelte");
  remove(value, "works");
  local(value, "compelte");
  show();
});
works.addEventListener("dragover", (e) => {
  e.preventDefault();
});
todo.addEventListener("dragover", (e) => {
  e.preventDefault();
});
compelte.addEventListener("dragover", (e) => {
  e.preventDefault();
});
addButton.addEventListener("click", showModal);
cancel.addEventListener("click", () => {
  input.value = "";
  closeModal();
});
done.addEventListener("click", () => {
  const value = input.value.trim();
  if (value) local(value, "works");
  show();
  input.value = "";
  closeModal();
});
window.addEventListener("keyup", (event) => {
  const { key } = event;
  if (key == "Enter" && !modal.className.includes("hidden")) {
    const value = input.value.trim();
    if (value) local(value, "works");
    show();
    input.value = "";
    closeModal();
  }
});
removeButton.addEventListener("click", rb);
show();
