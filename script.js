// Track mouse and keyboard independently so leaving one input method does
// not erase the preview while the other input method is still active.
let hoveredFigure = null;
let focusedFigure = null;

function renderPreview(figure) {
  const preview = document.getElementById("image");
  const placeholder = document.getElementById("preview-placeholder");
  const title = document.getElementById("preview-title");
  const description = document.getElementById("preview-description");

  document.querySelectorAll(".photo").forEach(function (photo) {
    photo.classList.toggle("is-active", photo === figure);
  });

  if (figure) {
    const image = figure.querySelector("img");
    preview.style.backgroundImage = 'url("' + image.src + '")';
    placeholder.hidden = true;
    title.textContent = figure.querySelector("figcaption").textContent;
    description.textContent = image.alt;
  } else {
    preview.style.backgroundImage = "";
    placeholder.hidden = false;
    title.textContent = "À vous de découvrir";
    description.textContent = "Les descriptions des paysages apparaissent ici.";
  }
}

// Called by onmouseover and onfocus.
function upDate(figure, input) {
  if (input === "keyboard") {
    focusedFigure = figure;
  } else {
    hoveredFigure = figure;
  }
  renderPreview(figure);
}

// Called by onmouseleave and onblur.
function undo(figure, input) {
  if (input === "keyboard" && focusedFigure === figure) {
    focusedFigure = null;
  } else if (input === "mouse" && hoveredFigure === figure) {
    hoveredFigure = null;
  }
  renderPreview(focusedFigure || hoveredFigure);
}

// Called by the body's onload event. Use a for loop over the six images
// to make their parent figures focusable in natural document order.
function addTabFocus() {
  console.log("Galerie chargée : ajout des attributs tabindex.");
  const images = document.querySelectorAll(".gallery img");
  for (let i = 0; i < images.length; i++) {
    const figure = images[i].closest("figure");
    figure.setAttribute("tabindex", "0");
    // Let touch users select a photo just as keyboard users do.
    figure.addEventListener("click", function () {
      figure.focus({ preventScroll: true });
    });
  }
}
