const filtersContainer = document.querySelector(".filters");

let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  exposure: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};

let file = null;
let img = null;
const reset = document.getElementById("reset-btn");
const download = document.getElementById("download-btn");

function createFilterElement(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = "name";

  const p = document.createElement("p");
  p.textContent = `${name}: ${value}${unit}`;

  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (e) => {
    filters[name].value = input.value;
    p.textContent = `${name}: ${input.value}${unit}`;
    applyFilters();
  });

  return div;
}

function createFilters() {
    Object.keys(filters).forEach((key) => {
  const filterElement = createFilterElement(
    key,
    filters[key].unit,
    filters[key].value,
    filters[key].min,
    filters[key].max,
  );
  filtersContainer.appendChild(filterElement);
});
}

createFilters();

const imageInput = document.getElementById("image-input");
const imageCanvas = document.getElementById("image-canvas");
const canvasCtx = imageCanvas.getContext("2d");
const placeholder = document.querySelector(".placeholder");

imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  placeholder.style.display = "none";
  imageCanvas.style.display = "block";
  const image = new Image();
  image.src = URL.createObjectURL(file);

  image.onload = () => {
    img = image;
    imageCanvas.width = image.width;
    imageCanvas.height = image.height;
    canvasCtx.drawImage(image, 0, 0);
  };
});

function applyFilters() {
  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
  canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})`.trim();
  canvasCtx.drawImage(img, 0, 0);
}

reset.addEventListener("click", () => {
  filters = {
    brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    contrast: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    exposure: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    saturation: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    hueRotation: {
      value: 0,
      min: 0,
      max: 360,
      unit: "deg",
    },
    blur: {
      value: 0,
      min: 0,
      max: 20,
      unit: "px",
    },
    grayscale: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    sepia: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    opacity: {
      value: 100,
      min: 0,
      max: 100,
      unit: "%",
    },
    invert: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
  };
  applyFilters();

  filtersContainer.innerHTML = "";
    createFilters();
});

download.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
});

const presets = {
  vintage: {
    brightness: 95,
    contrast: 85,
    exposure: 95,
    saturation: 70,
    hueRotation: 8,
    blur: 0,
    grayscale: 20,
    sepia: 65,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 110,
    contrast: 105,
    exposure: 108,
    saturation: 125,
    hueRotation: 12,
    blur: 0,
    grayscale: 0,
    sepia: 25,
    opacity: 100,
    invert: 0,
  },

  coolTone: {
    brightness: 95,
    contrast: 105,
    exposure: 100,
    saturation: 110,
    hueRotation: 200,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  cyberpunk: {
    brightness: 110,
    contrast: 140,
    exposure: 115,
    saturation: 180,
    hueRotation: 300,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  noir: {
    brightness: 90,
    contrast: 140,
    exposure: 95,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 100,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },

  faded: {
    brightness: 115,
    contrast: 75,
    exposure: 105,
    saturation: 85,
    hueRotation: 0,
    blur: 1,
    grayscale: 10,
    sepia: 15,
    opacity: 90,
    invert: 0,
  },

  dramatic: {
    brightness: 85,
    contrast: 150,
    exposure: 90,
    saturation: 115,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  dreamy: {
    brightness: 115,
    contrast: 90,
    exposure: 110,
    saturation: 105,
    hueRotation: 20,
    blur: 3,
    grayscale: 0,
    sepia: 20,
    opacity: 95,
    invert: 0,
  },

  sunset: {
    brightness: 110,
    contrast: 110,
    exposure: 115,
    saturation: 140,
    hueRotation: 25,
    blur: 0,
    grayscale: 0,
    sepia: 35,
    opacity: 100,
    invert: 0,
  },

  icy: {
    brightness: 100,
    contrast: 110,
    exposure: 100,
    saturation: 90,
    hueRotation: 180,
    blur: 0,
    grayscale: 5,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  glitch: {
    brightness: 120,
    contrast: 160,
    exposure: 120,
    saturation: 200,
    hueRotation: 90,
    blur: 1,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 10,
  },

  inverted: {
    brightness: 100,
    contrast: 100,
    exposure: 100,
    saturation: 100,
    hueRotation: 180,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 100,
  }
};

const presetsContainer = document.querySelector(".presets");

Object.keys(presets).forEach(presetName => {
  const presetBtn= document.createElement("button");
  presetBtn.classList.add("btn");
  presetBtn.innerText=presetName;
  presetsContainer.appendChild(presetBtn);

  presetBtn.addEventListener("click", () => {
    Object.keys(filters).forEach(filterName => {
      filters[filterName].value = presets[presetName][filterName];
    });
    applyFilters();
    filtersContainer.innerHTML = "";
    createFilters();
  });
});