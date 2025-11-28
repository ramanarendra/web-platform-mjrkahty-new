// const dayheader = document.getElementById("notifi-dayheader");
const notifyOuterSub = document.getElementById("notify-outersub");
// Get all date header elements (you can have multiple)
const dayHeaders = document.querySelectorAll(".dynamic-date");
const delIcon = document.getElementById("del-icon");
const notifyCards = document.querySelectorAll(".notifi-item");
const notifycard = document.getElementById("notifi-card");
 const d = new Date();
 const dateLabel = formatDateDividerLabel(d);
dayHeaders.forEach(header => {
header.innerHTML = `<span>${dateLabel}</span>`;
});
//   console.log("day is:",formatDateDividerLabel(d));
      
//    const dateheader = formatDateDividerLabel(d);
//    console.log("day is:",dateheader);
//   //  dayheader.innerHTML=`<span>${dateheader}</span>`;
notifyOuterSub.prepend(dayHeaders);

function formatDateDividerLabel(date) {
      const msPerDay = 24 * 60 * 60 * 1000;
      const today = new Date();
      // normalize to midnight
      const dMid = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const tMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const diffDays = Math.round((tMid - dMid) / msPerDay);

      if (diffDays === 0) return "Today";
      if (diffDays === 1) return "Yesterday";
      if (diffDays > 1 && diffDays < 7) {
        // return weekday name e.g. "Monday"
        return date.toLocaleDateString([], { weekday: 'long' });
      }
      // fallback: "24 Sep 2025"
      return date.toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" });
     }

// Function to update the icon based on selected messages
function updateTopIcon1() {
  const selectedMessages1 = document.querySelectorAll(".notifi-selected-v3");
  if (selectedMessages1.length > 0) {
    // show delete icon when any message is selected
    delIcon.innerHTML = `<img src="/images/delete2.svg" alt="delete" width="20" height="20">`;
    delIcon.classList.add("delete-mode");
  } else {
    // revert to star icon
    delIcon.innerHTML =  ` `;
    delIcon.classList.remove("delete-mode");
  }
}

// Add click event to ALL cards
notifyCards.forEach(card => {
  card.addEventListener("click", (e) => {
    e.stopPropagation();
    card.classList.toggle("notifi-selected-v3");
    updateTopIcon1();
  });
});
notifycard.addEventListener("click",()=> {
  

});

// --- When top icon is clicked ---
delIcon.addEventListener("click", () => {
    console.log("inside delete icon");
  if (delIcon.classList.contains("delete-mode")) {
    const selectedMessages2 = document.querySelectorAll(".notifi-selected-v3");
    if (selectedMessages2.length === 0) {
      //  updateTopIcon();
      return;
    }
     // Ask for confirmation
    const confirmed = confirm(`🗑️ Delete ${selectedMessages2.length} selected message(s)?`);

    if (confirmed) {
      // If confirmed, delete messages
      selectedMessages2.forEach(msg1 => msg1.remove());
      updateTopIcon1();
    } else {
      // If cancelled — revert to star and clear selections
      selectedMessages2.forEach(msg1 => msg1.classList.remove("notifi-selected-v3"));
       delIcon.innerHTML =  ` `;
      updateTopIcon();
    }

    // if (confirm(`🗑️ Delete ${selectedMessages.length} selected message(s)?`)) {
    //   selectedMessages.forEach(msg => msg.remove());
    //   updateTopIcon();
    // }
  }
  //  else {
  //   // normal mode — you can open dropdown or mark favorites etc.
  //   alert("⭐ Top star clicked — no messages selected!");
  // }
});