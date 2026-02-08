const schedule = {
  monday: [
    "Clean sink",
    "Clean stovetop",
    "Clean kitchen table",
    "Wipe appliances",
    "Wipe fridge",
    "Sweep & mop",
    "Clean and dry dish rack",
    "Sanitize surfaces"
  ],
  tuesday: [
    "Vacuum & mop floor",
    "Clean electronics",
    "Dust & wipe furniture",
    "Declutter",
    "Spot clean stains",
    "Arrange furniture",
    "Organize books/magazines",
    "Check lighting"
  ],
  wednesday: [
    "Vacuum & mop floor",
    "Change sheets",
    "Dust & wipe furniture",
    "Declutter",
    "Tidy clothes & drawer",
    "Spot clean stains",
    "Air purification",
    "Organize clothing"
  ],
  thursday: [
    "Wipe mirrors",
    "Clean toilet, bath & sink",
    "Vacuum & mop floor",
    "Stock up toilet paper",
    "Replace towels & rugs",
    "Empty trash",
    "Clean mirrors",
    "Check for spills"
  ],
  friday: [
    "Change rugs",
    "Organize shoes/coats",
    "Disinfect doorknobs",
    "Dust surfaces",
    "Dust decorations",
    "Clean glass surfaces",
    "Shake out mats",
    "Check for spills"
  ],
  saturday: [
    "Clean out fridge",
    "Organize pantry",
    "Clear expired items",
    "Plan your meals",
    "Make a shopping list",
    "Grocery shopping",
    "Unload and organize"
  ],
  sunday: [
    "Vacuum car",
    "Clean blinds",
    "Clean hallways",
    "Pet hair removal",
    "Clean under furniture",
    "Declutter drawers",
    "Dryer vent cleaning",
    "Carpet & rug cleaning"
  ]
};

const dayOrder = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday"
];

const dayMap = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday"
];

let currentDay = dayMap[new Date().getDay()];

const taskList = document.getElementById("taskList");
const dayTitle = document.getElementById("dayTitle");
const resetBtn = document.getElementById("resetBtn");
const dayNav = document.getElementById("dayNav");

/* ---------- Render Day Buttons ---------- */
dayOrder.forEach(day => {
  const btn = document.createElement("button");
  btn.textContent = day.charAt(0).toUpperCase() + day.slice(1);

  btn.addEventListener("click", () => {
    currentDay = day;
    renderDay();
  });

  dayNav.appendChild(btn);
});

/* ---------- Render Tasks ---------- */
function renderDay() {
  taskList.innerHTML = "";

  const storageKey = `cleaning-${currentDay}`;
  const savedState =
    JSON.parse(localStorage.getItem(storageKey)) || {};

  dayTitle.textContent =
    currentDay.charAt(0).toUpperCase() + currentDay.slice(1);

  document.querySelectorAll("#dayNav button").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.textContent.toLowerCase() === currentDay
    );
  });

  schedule[currentDay].forEach((task, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = savedState[index] || false;

    checkbox.addEventListener("change", () => {
      savedState[index] = checkbox.checked;
      localStorage.setItem(storageKey, JSON.stringify(savedState));

      if (navigator.vibrate) navigator.vibrate(20);
    });

    const label = document.createElement("span");
    label.textContent = task;

    li.appendChild(checkbox);
    li.appendChild(label);
    taskList.appendChild(li);
  });
}

/* ---------- Reset Button ---------- */
resetBtn.addEventListener("click", () => {
  localStorage.removeItem(`cleaning-${currentDay}`);
  renderDay();
});

/* ---------- Initial Load ---------- */
renderDay();
