function setActive(active) {
  const buttons = ["live", "schedule", "result"];

  buttons.forEach((btn) => {
    const buttonElement = document.getElementById(`btn-${btn}`);
    buttonElement.classList.remove("bg-red-500", "text-white");
    buttonElement.classList.add("text-red-500", "hover:bg-red-200");
  });

  const activeButton = document.getElementById(`btn-${active}`);
  activeButton.classList.remove("text-red-500", "hover:bg-red-200");
  activeButton.classList.add("bg-red-500", "text-white");
}

document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("hidden");
});

function setActive2(active) {
  const buttons = ["new-add", "transfer", "birthday"];

  buttons.forEach((btn) => {
    const buttonElement = document.getElementById(`btn-${btn}`);
    buttonElement.classList.remove("bg-red-500", "text-white", "scale-105");
    buttonElement.classList.add("text-red-500", "hover:bg-red-200");
  });

  const activeButton = document.getElementById(`btn-${active}`);
  activeButton.classList.remove("text-red-500", "hover:bg-red-200");
  activeButton.classList.add("bg-red-500", "text-white", "scale-105");
}

function setActive3(active) {
  const buttons = ["recent-winner", "new-add-winner"];

  buttons.forEach((btn) => {
    const buttonElement = document.getElementById(`btn-${btn}`);
    buttonElement.classList.remove("bg-red-500", "text-white", "scale-105");
    buttonElement.classList.add("text-red-500", "hover:bg-red-200");
  });

  const activeButton = document.getElementById(`btn-${active}`);
  activeButton.classList.remove("text-red-500", "hover:bg-red-200");
  activeButton.classList.add("bg-red-500", "text-white", "scale-105");
}

function setActive4(active) {
  const buttons = ["U10", "U13", "U16"];

  buttons.forEach((btn) => {
    const buttonElement = document.getElementById(`btn-${btn}`);
    buttonElement.classList.remove("bg-red-500", "text-white", "scale-105");
    buttonElement.classList.add("text-red-500", "hover:bg-red-200");
  });

  const activeButton = document.getElementById(`btn-${active}`);
  activeButton.classList.remove("text-red-500", "hover:bg-red-200");
  activeButton.classList.add("bg-red-500", "text-white", "scale-105");
}

function setActive5(active) {
  const buttons = ["U10-club", "U13-club", "U16-club"];

  buttons.forEach((btn) => {
    const buttonElement = document.getElementById(`btn-${btn}`);
    buttonElement.classList.remove("bg-red-500", "text-white", "scale-105");
    buttonElement.classList.add("text-red-500", "hover:bg-red-200");
  });

  const activeButton = document.getElementById(`btn-${active}`);
  activeButton.classList.remove("text-red-500", "hover:bg-red-200");
  activeButton.classList.add("bg-red-500", "text-white", "scale-105");
}

function setActive6(active) {
  const buttons = ["U10-klasemen", "U13-klasemen", "U16-klasemen"];

  buttons.forEach((btn) => {
    const buttonElement = document.getElementById(`btn-${btn}`);
    buttonElement.classList.remove("bg-red-500", "text-white", "scale-105");
    buttonElement.classList.add("text-red-500", "hover:bg-red-200");
  });

  const activeButton = document.getElementById(`btn-${active}`);
  activeButton.classList.remove("text-red-500", "hover:bg-red-200");
  activeButton.classList.add("bg-red-500", "text-white", "scale-105");
}

function toggleAccordion(index) {
  const content = document.getElementById(`content-${index}`);
  const icon = document.getElementById(`icon-${index}`);

  // SVG for Minus icon
  const minusSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4">
      <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
    </svg>
  `;

  // SVG for Plus icon
  const plusSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4">
      <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
    </svg>
  `;

  // Toggle the content's max-height for smooth opening and closing
  if (content.style.maxHeight && content.style.maxHeight !== "0px") {
    content.style.maxHeight = "0";
    icon.innerHTML = plusSVG;
  } else {
    content.style.maxHeight = content.scrollHeight + "px";
    icon.innerHTML = minusSVG;
  }
}
