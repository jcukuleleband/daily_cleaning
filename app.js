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

const dayMap = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday"
];

const todayKey = dayMap[new Date().getDay()];
const storageKey = `cleaning-${todayKey}`;

const taskList = document.getElementById("taskList");
const dayTitle = document.getElementById("dayTitle");
const resetBtn = document.getElementById("resetBtn");

dayTitle.textContent =
  todayKey.charAt(0).toUpperCase() + todayKey.slice(1);

const savedState =
  JSON.parse(localStorage.getItem(storageKey)) || {};

schedule[todayKey].forEach((task, index) => {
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

resetBtn.addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  location.reload();
});
