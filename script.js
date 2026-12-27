// sagrābjam visu, ko vajadzēs
const form = document.getElementById("add");
const titleInput = document.getElementById("title");
const dateInput = document.getElementById("date");
const error = document.getElementById("error");
const list = document.getElementById("tasks");
const counter = document.getElementById("counter");

form.addEventListener("submit", function (event) {
  // lai lapa nepārlādējas un viss nepazūd
  event.preventDefault();

  const title = titleInput.value.trim();
  const date = dateInput.value;

  // čekojam, vai nav iemests kaut kāds sviests
  const message = validate(title, date);
  error.textContent = message;
  if (message !== "") return;

  addTask(title, date);
  form.reset();
  titleInput.focus();
});

// atgriež kļūdas tekstu, ja viss čiki tad tukšumu
function validate(title, date) {
  if (title.length < 3) return "Ieraksti vismaz 3 simbolus";
  if (date === "") return "Izvēlies termiņu";

  // šodienas datums formātā gads-mēnesis-diena
  const today = new Date().toLocaleDateString("sv-SE");
  if (date < today) return "Termiņš nevar būt pagātnē";

  return "";
}

// uzcepam jaunu rindiņu sarakstā
function addTask(title, date) {
  const li = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = title + " (līdz " + date.split("-").reverse().join(".") + ")";

  // poga, ar ko atzīmēt, ka gatavs
  const doneButton = document.createElement("button");
  doneButton.textContent = "Gatavs";
  doneButton.addEventListener("click", function () {
    li.classList.toggle("done");
    doneButton.textContent = li.classList.contains("done") ? "Atcelt" : "Gatavs";
    updateCounter();
  });

  // poga, kas aizslauka darbu prom
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Dzēst";
  deleteButton.addEventListener("click", function () {
    li.remove();
    updateCounter();
  });

  li.append(text, doneButton, deleteButton);
  list.append(li);
  updateCounter();
}

// saskaitām, cik vēl jāpūlas
function updateCounter() {
  const left = list.querySelectorAll("li:not(.done)").length;
  counter.textContent = "Atlikušie uzdevumi: " + left;
}

// palaižam uzreiz, lai rāda nulli
updateCounter();
