// sagrabjam visu, ko vajadzes
const form = document.getElementById("add");
const titleInput = document.getElementById("title");
const dateInput = document.getElementById("date");
const error = document.getElementById("error");
const list = document.getElementById("tasks");
const counter = document.getElementById("counter");
const search = document.getElementById("search");
const nothing = document.getElementById("nothing");
const submitButton = form.querySelector("button");

// kuru darbu pasreiz bakstam, null nozime nevienu
let editing = null;

form.addEventListener("submit", function (event) {
  // lai lapa neparladejas un viss nepazud
  event.preventDefault();

  const title = titleInput.value.trim();
  const date = dateInput.value;

  // cekojam, vai nav iemests kaut kads sviests
  const message = validate(title, date);
  error.textContent = message;
  if (message !== "") return;

  // ja labojam, tad parrakstam veco, ja ne, cepam jaunu
  if (editing) {
    fillTask(editing, title, date);
    stopEditing();
  } else {
    addTask(title, date);
    form.reset();
  }
  filterTasks();
  titleInput.focus();
});

// atgriez kludas tekstu, ja viss ciki tad tuksumu
function validate(title, date) {
  if (title.length < 3) return "Ieraksti vismaz 3 simbolus";
  if (date === "") return "Izvēlies termiņu";

  // sodienas datums formata gads-menesis-diena
  const today = new Date().toLocaleDateString("sv-SE");
  if (date < today) return "Termiņš nevar būt pagātnē";

  return "";
}

// uzcepam jaunu rindinu saraksta
function addTask(title, date) {
  const li = document.createElement("li");

  const text = document.createElement("span");

  // poga, ar ko atzimet, ka gatavs
  const doneButton = document.createElement("button");
  doneButton.textContent = "Gatavs";
  doneButton.addEventListener("click", function () {
    li.classList.toggle("done");
    doneButton.textContent = li.classList.contains("done") ? "Atcelt" : "Gatavs";
    updateCounter();
  });

  // poga, ar ko pielabot, ja sarakstiji greizi
  const editButton = document.createElement("button");
  editButton.textContent = "Labot";
  editButton.addEventListener("click", function () {
    editing = li;
    titleInput.value = li.dataset.title;
    dateInput.value = li.dataset.date;
    error.textContent = "";
    submitButton.textContent = "Saglabāt izmaiņas";
    titleInput.focus();
  });

  // poga, kas aizslauka darbu prom
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Dzēst";
  deleteButton.addEventListener("click", function () {
    // ja dzesam to, ko labojam, tad forma jaattira
    if (editing === li) stopEditing();
    li.remove();
    filterTasks();
    updateCounter();
  });

  li.append(text, doneButton, editButton, deleteButton);
  fillTask(li, title, date);
  list.append(li);
  updateCounter();
}

// iebazam rindina tekstu un paslepjam datus prieks labosanas
function fillTask(li, title, date) {
  li.dataset.title = title;
  li.dataset.date = date;
  li.querySelector("span").textContent = title + " (līdz " + date.split("-").reverse().join(".") + ")";
}

// metam mieru labosanai
function stopEditing() {
  editing = null;
  form.reset();
  error.textContent = "";
  submitButton.textContent = "Pievienot uzdevumu";
}

// paslepj visu, kas neatbilst mekletajam
function filterTasks() {
  const query = search.value.trim().toLowerCase();
  let found = 0;

  list.querySelectorAll("li").forEach(function (li) {
    li.hidden = !li.dataset.title.toLowerCase().includes(query);
    if (!li.hidden) found++;
  });

  nothing.hidden = query === "" || found > 0;
}

// meklejam uzreiz, kamer cilveks raksta
search.addEventListener("input", filterTasks);

// saskaitam, cik vel japulas
function updateCounter() {
  const left = list.querySelectorAll("li:not(.done)").length;
  counter.textContent = "Atlikušie uzdevumi: " + left;
}

// palaizam uzreiz, lai rada nulli
updateCounter();