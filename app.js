const skinTones = [
  { name: "Porcelain", hex: "#F7E2D1" },
  { name: "White", hex: "#EED0B7" },
  { name: "Fair", hex: "#DFC0A2" },
  { name: "Beige", hex: "#CFA47D" },
  { name: "Light brown", hex: "#B77F55" },
  { name: "Tan brown", hex: "#96613E" },
  { name: "Brown", hex: "#74472F" },
  { name: "Deep brown", hex: "#553225" },
  { name: "Black", hex: "#352419" }
];

const undertoneColors = {
  warm: ["#C86A43", "#D2A62C", "#7D8543", "#B08A5A", "#E89A7B", "#3A7D78", "#F1E3C2"],
  cool: ["#345B86", "#3F8063", "#A49BC8", "#C98FA1", "#3F5FA8", "#74516F", "#BFC5C3"],
  neutral: ["#7A3945", "#4A8179", "#C4979A", "#4F7052", "#7182A3", "#D9D6CA", "#AEB8B2"]
};

const defaultPalette = ["#B8C5A8", "#E8B7A6", "#557469", "#B7A0C4", "#A8BBC7", "#C8A15A", "#1F2E2A"];
const outfitDefaults = { top: "#4b6b63", bottom: "#1F2E2A", shoes: "#C8A15A" };

const state = {
  gender: "female",
  skinIndex: 4,
  undertone: "neutral",
  item: "top",
  colors: { ...outfitDefaults }
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function buildSkinOptions() {
  $("#skinOptions").innerHTML = skinTones.map((tone, index) =>
    `<button class="skin-swatch${index === state.skinIndex ? " active" : ""}" type="button"
      role="radio" aria-checked="${index === state.skinIndex}" data-index="${index}"
      style="background:${tone.hex}" title="${tone.name}" aria-label="${tone.name}"></button>`
  ).join("");
}

function buildPalette() {
  const palette = [...new Set([...undertoneColors[state.undertone], ...defaultPalette])].slice(0, 7);
  $("#palette").innerHTML = palette.map((color) =>
    `<button class="palette-swatch${state.colors[state.item].toLowerCase() === color.toLowerCase() ? " active" : ""}"
      type="button" data-color="${color}" style="background:${color}" aria-label="Use ${color}"></button>`
  ).join("");
  buildSuggestions();
}

function buildSuggestions() {
  const depth = state.skinIndex <= 2 ? "fair" : state.skinIndex <= 5 ? "medium" : "deep";
  const depthColors = {
    fair: ["#93B5C6", "#E9BCC1", "#A7BDA1", "#DDE1D4", "#C7B4D1", "#E9D5A8", "#7CA39B"],
    medium: ["#C77A4B", "#287A78", "#E7D7B1", "#B05D51", "#728A63", "#B6A15A", "#6E8BA2"],
    deep: ["#F4F1E8", "#E94F8B", "#2F67B8", "#F1C93B", "#67A98D", "#C6783D", "#B6A1C8"]
  };
  const mixed = [...undertoneColors[state.undertone], ...depthColors[depth]];
  const suggestions = [...new Set(mixed)].slice(0, 7);
  $("#suggestions").innerHTML = suggestions.map((color) =>
    `<button class="suggestion-swatch" type="button" data-color="${color}"
      style="background:${color}" aria-label="Try ${color}" title="${color}"></button>`
  ).join("");
}

function applySelectedColor(color) {
  state.colors[state.item] = color;
  $("#topShape").style.fill = state.colors.top;
  $("#bottomShape").style.fill = state.colors.bottom;
  $("#shoeLeft").style.fill = state.colors.shoes;
  $("#shoeRight").style.fill = state.colors.shoes;
  $$(".palette-swatch").forEach((button) =>
    button.classList.toggle("active", button.dataset.color.toLowerCase() === color.toLowerCase())
  );
  $("#customColor").value = color;
  updateMatch(color);
}

function updateMatch(color) {
  const suggested = [...undertoneColors[state.undertone]];
  const depth = state.skinIndex <= 2 ? "fair" : state.skinIndex <= 5 ? "medium" : "deep";
  const depthColors = {
    fair: ["#93B5C6", "#E9BCC1", "#A7BDA1", "#DDE1D4", "#C7B4D1", "#E9D5A8", "#7CA39B"],
    medium: ["#C77A4B", "#287A78", "#E7D7B1", "#B05D51", "#728A63", "#B6A15A", "#6E8BA2"],
    deep: ["#F4F1E8", "#E94F8B", "#2F67B8", "#F1C93B", "#67A98D", "#C6783D", "#B6A1C8"]
  };
  const matches = [...suggested, ...depthColors[depth]].some((item) => item.toLowerCase() === color.toLowerCase());
  $("#matchTitle").textContent = matches ? "Great match" : "Interesting choice";
  $("#matchText").textContent = matches ? "This color complements your tone" : "Try a suggested color for balance";
}

function applyGender(gender) {
  state.gender = gender;
  $("#mannequin").classList.toggle("male", gender === "male");
  $("#mannequin").setAttribute("aria-label", `${gender} mannequin`);
  $("#realModel").classList.toggle("male", gender === "male");
  $("#realModel").setAttribute("aria-label", `${gender} fashion model`);
  $$(".segment").forEach((button) => {
    const active = button.dataset.gender === gender;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
  const male = gender === "male";
  $("#topShape").setAttribute("d", male
    ? "M104 162c16-8 30-10 46-10s30 2 46 10l31 21-18 61-28-11 8 86H111l8-86-28 11-18-61z"
    : "M111 162c12-7 27-10 39-10s27 3 39 10l26 17-15 58-27-10 7 92H120l7-92-27 10-15-58z");
  document.querySelector(".fabric-shading").setAttribute("d", male
    ? "M104 162c16-8 30-10 46-10s30 2 46 10l31 21-18 61-28-11 8 86H111l8-86-28 11-18-61z"
    : "M111 162c12-7 27-10 39-10s27 3 39 10l26 17-15 58-27-10 7 92H120l7-92-27 10-15-58z");
  $("#bottomShape").setAttribute("d", male
    ? "M111 319h78l12 119-46 5-5-76-5 76-46-5z"
    : "M120 319h60l13 119-45 5-48-5z");
}

function applySkin(index) {
  state.skinIndex = Number(index);
  $$(".skin").forEach((element) => element.style.fill = skinTones[index].hex);
  $("#skinName").textContent = skinTones[index].name;
  $$(".skin-swatch").forEach((button) => {
    const active = Number(button.dataset.index) === index;
    button.classList.toggle("active", active);
    button.setAttribute("aria-checked", active);
  });
  buildSuggestions();
  updateMatch(state.colors[state.item]);
}

buildSkinOptions();
buildPalette();
applyGender("female");
applySkin(state.skinIndex);
applySelectedColor(state.colors.top);

$("#skinOptions").addEventListener("click", (event) => {
  const button = event.target.closest(".skin-swatch");
  if (button) applySkin(Number(button.dataset.index));
});

$("#undertoneOptions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-undertone]");
  if (!button) return;
  state.undertone = button.dataset.undertone;
  $$("#undertoneOptions button").forEach((item) => item.classList.toggle("active", item === button));
  buildPalette();
  updateMatch(state.colors[state.item]);
});

$("#itemOptions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-item]");
  if (!button) return;
  state.item = button.dataset.item;
  $$("#itemOptions button").forEach((item) => item.classList.toggle("active", item === button));
  $$(".palette-swatch").forEach((swatch) =>
    swatch.classList.toggle("active", swatch.dataset.color.toLowerCase() === state.colors[state.item].toLowerCase())
  );
  $("#customColor").value = state.colors[state.item];
  updateMatch(state.colors[state.item]);
});

$$(".segment").forEach((button) =>
  button.addEventListener("click", () => applyGender(button.dataset.gender))
);

$("#palette").addEventListener("click", (event) => {
  const button = event.target.closest("[data-color]");
  if (button) applySelectedColor(button.dataset.color);
});

$("#suggestions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-color]");
  if (button) applySelectedColor(button.dataset.color);
});

$("#customColor").addEventListener("input", (event) => applySelectedColor(event.target.value));

$("#autoStyle").addEventListener("click", () => {
  const suggestions = $$("#suggestions .suggestion-swatch").map((button) => button.dataset.color);
  state.colors.top = suggestions[0] || undertoneColors[state.undertone][0];
  state.colors.bottom = suggestions[3] || undertoneColors[state.undertone][3];
  state.colors.shoes = suggestions[5] || undertoneColors[state.undertone][5];
  $("#topShape").style.fill = state.colors.top;
  $("#bottomShape").style.fill = state.colors.bottom;
  $("#shoeLeft").style.fill = state.colors.shoes;
  $("#shoeRight").style.fill = state.colors.shoes;
  applySelectedColor(state.colors[state.item]);
});

$("#resetButton").addEventListener("click", () => {
  Object.assign(state, { gender: "female", skinIndex: 4, undertone: "neutral", item: "top", colors: { ...outfitDefaults } });
  applyGender("female");
  applySkin(4);
  $$("#undertoneOptions button").forEach((button) => button.classList.toggle("active", button.dataset.undertone === "neutral"));
  $$("#itemOptions button").forEach((button) => button.classList.toggle("active", button.dataset.item === "top"));
  buildPalette();
  $("#topShape").style.fill = outfitDefaults.top;
  $("#bottomShape").style.fill = outfitDefaults.bottom;
  $("#shoeLeft").style.fill = outfitDefaults.shoes;
  $("#shoeRight").style.fill = outfitDefaults.shoes;
  applySelectedColor(outfitDefaults.top);
});

const dialog = $("#undertoneDialog");
$("#undertoneHelp").addEventListener("click", () => dialog.showModal());
$(".dialog-close").addEventListener("click", () => dialog.close());
