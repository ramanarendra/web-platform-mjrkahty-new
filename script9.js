// const customSelect = document.getElementById("multiSelect");

// const selected = customSelect.querySelector(".select-selected-v3");
// const optionsContainer = customSelect.querySelector(".select-items-v3");
// const checkboxes = optionsContainer.querySelectorAll("input[type='checkbox']");

// // Toggle dropdown
// selected.addEventListener("click", function (e) {
//   e.stopPropagation();
//   optionsContainer.classList.toggle("select-show-v3");
//   this.classList.toggle("select-arrow-active");
// });

// // Update selected text when checkboxes change
// checkboxes.forEach((checkbox) => {
//   checkbox.addEventListener("change", () => {
//     updateSelectedText();
//   });
// });

// // Close dropdown when clicking outside
// document.addEventListener("click", function () {
//   optionsContainer.classList.remove("select-show-v3");
//   selected.classList.remove("select-arrow-active");
// });

// // Function to update text in selected box
// function updateSelectedText() {
//   const selectedOptions = [];
//   checkboxes.forEach((checkbox) => {
//     if (checkbox.checked) {
//       selectedOptions.push(checkbox.value);
//     }
//   });

//   if (selectedOptions.length > 0) {
//     selected.innerHTML = selectedOptions.map(opt => `<span class="selected-option-v3">${opt}</span>`).join(" ");
//   } else {
//     selected.textContent = "Select car(s)";
//   }
// }

function initMultiSelects() {
  const allSelects = document.querySelectorAll('.custom-select-v3');

  allSelects.forEach((select) => {
    const selected = select.querySelector('.select-selected-v3');
    const optionsContainer = select.querySelector('.select-items-v3');
    const checkboxes = select.querySelectorAll("input[type='checkbox']");

    // Toggle dropdown visibility
    selected.addEventListener('click', function (e) {
      e.stopPropagation();
      closeAllSelects();
      optionsContainer.classList.toggle('select-show-v3');
      this.classList.toggle('select-arrow-active');
    });

    // Update text when checkboxes change
    checkboxes.forEach((cb) => {
      cb.addEventListener('change', () =>
        updateSelectedText(select, selected, checkboxes)
      );
    });
  });

  // Close all dropdowns when clicking outside
  document.addEventListener('click', closeAllSelects);
}

function closeAllSelects() {
  document
    .querySelectorAll('.select-items-v3')
    .forEach((opt) => opt.classList.remove('select-show-v3'));
  document
    .querySelectorAll('.select-selected-v3')
    .forEach((sel) => sel.classList.remove('select-arrow-active'));
}

function updateSelectedText(select, selected, checkboxes) {
  const selectedValues = Array.from(checkboxes)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);

  if (selectedValues.length > 0) {
    selected.innerHTML = selectedValues
      // .join(",")
      .map((val) => `<span class="selected-option-v3">${val}</span>`)
      .join(',');
  } else {
    selected.textContent =
      select.dataset.select == '1' ? 'Select class' : 'Select car(s)';
  }
}

// Initialize everything
initMultiSelects();

//custom select
// var x, i, j, l, ll, selElmnt, a, b, c;
// /* Look for any elements with the class "custom-select": */
// x = document.getElementsByClassName("custom-select");
// l = x.length;
// for (i = 0; i < l; i++) {
//   selElmnt = x[i].getElementsByTagName("select")[0];
//   ll = selElmnt.length;
//   /* For each element, create a new DIV that will act as the selected item: */
//   a = document.createElement("DIV");
//   a.setAttribute("class", "select-selected");
//   a.innerHTML = selElmnt.options[selElmnt.selectedIndex].innerHTML;
//   x[i].appendChild(a);
//   /* For each element, create a new DIV that will contain the option list: */
//   b = document.createElement("DIV");
//   b.setAttribute("class", "select-items select-hide");
//   for (j = 1; j < ll; j++) {
//     /* For each option in the original select element,
//     create a new DIV that will act as an option item: */
//     c = document.createElement("DIV");
//     c.innerHTML = selElmnt.options[j].innerHTML;
//     c.addEventListener("click", function(e) {
//         /* When an item is clicked, update the original select box,
//         and the selected item: */
//         var y, i, k, s, h, sl, yl;
//         s = this.parentNode.parentNode.getElementsByTagName("select")[0];
//         sl = s.length;
//         h = this.parentNode.previousSibling;
//         for (i = 0; i < sl; i++) {
//           if (s.options[i].innerHTML == this.innerHTML) {
//             s.selectedIndex = i;
//             h.innerHTML = this.innerHTML;
//             y = this.parentNode.getElementsByClassName("same-as-selected");
//             yl = y.length;
//             for (k = 0; k < yl; k++) {
//               y[k].removeAttribute("class");
//             }
//             this.setAttribute("class", "same-as-selected");
//             break;
//           }
//         }
//         h.click();
//     });
//     b.appendChild(c);
//   }
//   x[i].appendChild(b);
//   a.addEventListener("click", function(e) {
//     /* When the select box is clicked, close any other select boxes,
//     and open/close the current select box: */
//     e.stopPropagation();
//     closeAllSelect(this);
//     this.nextSibling.classList.toggle("select-hide");
//     this.classList.toggle("select-arrow-active");
//   });
// }

// function closeAllSelect(elmnt) {
//   /* A function that will close all select boxes in the document,
//   except the current select box: */
//   var x, y, i, xl, yl, arrNo = [];
//   x = document.getElementsByClassName("select-items");
//   y = document.getElementsByClassName("select-selected");
//   xl = x.length;
//   yl = y.length;
//   for (i = 0; i < yl; i++) {
//     if (elmnt == y[i]) {
//       arrNo.push(i)
//     } else {
//       y[i].classList.remove("select-arrow-active");
//     }
//   }
//   for (i = 0; i < xl; i++) {
//     if (arrNo.indexOf(i)) {
//       x[i].classList.add("select-hide");
//     }
//   }
// }

// /* If the user clicks anywhere outside the select box,
// then close all select boxes: */
// document.addEventListener("click", closeAllSelect);
