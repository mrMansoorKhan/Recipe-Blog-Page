function printRecipe() {
  window.print();
}

function saveRecipe() {
  alert("Recipe saved to your favorites!");
}

const checkboxes = document.querySelectorAll('input[type="checkbox"]');
checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", function () {
    const label = this.nextElementSibling;
    if (this.checked) {
      label.style.textDecoration = "line-through";
      label.style.color = "#999";
    } else {
      label.style.textDecoration = "none";
      label.style.color = "#333";
    }
  });
});
