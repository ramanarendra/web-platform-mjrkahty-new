const chatMessages = document.getElementById('chatMessages');
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
const chatInput = document.getElementById('chatInput');
const headerMessage = document.getElementById('headerMessage');
const attachBtn = document.getElementById('eva-attach-btn-v3');
const attachmentPreview = document.getElementById('attachmentPreview');
const sendBtn = document.getElementById('sendBtn');
// const dotsBtn = document.getElementById("card-dots");
const dropdownMenu = document.getElementById('dropdownMenu');
const cardDots = document.getElementById('card-dots');
const d = new Date();
let attachedFiles = [];
// Toggle emoji picker visibility
emojiBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  emojiPicker.style.display =
    emojiPicker.style.display === 'none' ? 'block' : 'none';
});
// When an emoji is selected, insert it into chat input
emojiPicker.addEventListener('emoji-click', (event) => {
  const emoji = event.detail.unicode;
  chatInput.value += emoji; // Append emoji to input
  emojiPicker.style.display = 'none'; // hide after selection
});
// Hide emoji picker when clicking outside
document.addEventListener('click', (e) => {
  if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
    emojiPicker.style.display = 'none';
  }
});

// Handle attachments
attachBtn.addEventListener('click', () => {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.multiple = true;

  fileInput.onchange = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      attachedFiles.push(file);
      const chip = document.createElement('div');

      chip.classList.add('attachment-chip-v3');
      chip.textContent = file.name;

      const removeBtn = document.createElement('button');
      removeBtn.textContent = '✕';
      removeBtn.onclick = () => {
        attachedFiles = attachedFiles.filter((f) => f !== file);
        chip.remove();
      };

      chip.appendChild(removeBtn);
      attachmentPreview.appendChild(chip);
    });
  };

  fileInput.click();
});

console.log('day is:', formatDateDividerLabel(d));

const dateheader = formatDateDividerLabel(d);
console.log('day is:', dateheader);

const dateTop = (document.getElementById('date').innerHTML =
  formatDateDividerLabel(d) +
  ' ' +
  d.toLocaleDateString([], {
    month: 'short', // "Sep"
    day: '2-digit', // "24"
    year: 'numeric', // "2025"
  }));
console.log('daytop is:', dateheader + ',' + dateTop);

function formatDateDividerLabel(date) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const today = new Date();
  // normalize to midnight
  const dMid = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const tMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diffDays = Math.round((tMid - dMid) / msPerDay);

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays > 1 && diffDays < 7) {
    // return weekday name e.g. "Monday"
    return date.toLocaleDateString([], { weekday: 'long' });
  }
  // fallback: "24 Sep 2025"
  return date.toLocaleDateString([], {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
function addMessage(text, sender, heading = '', attachments = []) {
  const msg = document.createElement('div');

  // adding new
  // msg.classList.add("message");
  // if (isUser) msg.classList.add("user");

  //  const messageText = document.createElement("div");
  //  messageText.classList.add("message-text");
  msg.classList.add('message-v3', sender);
  const msgpart1 = document.createElement('div');
  msgpart1.classList.add('message-part1-v3');
  if (heading) {
    const header = document.createElement('div');
    header.textContent = heading;
    header.style.fontWeight = 'bold';
    header.style.marginTop = '5px';
    header.style.paddingLeft = '5px';
    msgpart1.appendChild(header);
  }

  if (text) {
    const messageText = document.createElement('div');
    // messageText.classList.add("message-text");
    messageText.style.marginTop = '0px';
    messageText.style.width = '200px';
    messageText.style.padding = '5px';
    const urlRegex = /\b((https?:\/\/)|(www\.))([^\s]+)/gi;

    // Replace URLs with clickable <a> tags
    const htmlText = text.replace(urlRegex, (url) => {
      let hyperlink = url;
      // Add http:// if missing (for www. links)
      if (!hyperlink.match(/^https?:\/\//i)) {
        hyperlink = 'http://' + hyperlink;
      }
      return `<a href="${hyperlink}" target="_blank" style="color: #303F9F;
   text-decoration:underline;">${url}</a>`;
    });

    // Use innerHTML (safe here since you're controlling the input)
    messageText.innerHTML = htmlText;
    // ✅ Prevent selecting message when clicking a link
    messageText.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.stopPropagation();
      });
    });

    // messageText.textContent = text;
    msgpart1.appendChild(messageText);
    // msg.appendChild(msgpart1);
  }

  msg.appendChild(msgpart1);
  if (attachments.length > 0) {
    const attachContainer = document.createElement('div');
    attachments.forEach((file) => {
      const fileURL = URL.createObjectURL(file); // create a downloadable URL
      const linkWrapper = document.createElement('div');
      linkWrapper.style.display = 'flex';
      linkWrapper.style.alignItems = 'center';
      linkWrapper.style.marginTop = '4px';

      const link = document.createElement('a');
      link.href = fileURL;
      link.download = file.name;
      link.classList.add('attachment-link-v3');
      link.textContent = `📎 ${file.name}`;
      // link.textContent = `'\n'`;
      link.target = '_blank';
      //  link.style.color = "#007bff";
      link.style.wordBreak = 'break-all';

      // linkWrapper.appendChild(icon);
      linkWrapper.appendChild(link);
      attachContainer.appendChild(linkWrapper);
      // attachContainer.appendChild(link);
    });
    // ✅ Prevent selecting message when clicking a link
    attachContainer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.stopPropagation();
      });
    });
    msgpart1.appendChild(attachContainer);
    msg.appendChild(msgpart1);
  }

  const time = document.createElement('span');
  time.classList.add('timestamp');
  const now = new Date();
  time.textContent = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  const msgpart2 = document.createElement('div');
  msgpart2.classList.add('message-part2-v3');
  // Star button
  const star = document.createElement('span');
  // star.className("star-position-v3");
  star.classList.add('star-v3');
  star.textContent = '☆'; // empty star

  star.addEventListener('click', (event) => {
    event.stopPropagation(); // <-- important line
    star.classList.toggle('filled');
    star.textContent = star.classList.contains('filled') ? '★' : '☆';
  });
  // ✅ select/unselect message on click
  msg.addEventListener('click', () => {
    event.stopPropagation(); // <-- important line
    msg.classList.toggle('selected-v3');
    console.log('inside msg');
    updateTopIcon();
  });

  msgpart2.appendChild(time);
  msg.appendChild(msgpart2);
  msgpart2.appendChild(star);
  msg.appendChild(msgpart2);

  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener('click', () => {
  const text = chatInput.value.trim();
  const headerText = headerMessage.value.trim();
  console.log('header text:  text', headerText, text);
  const attachfiles = attachedFiles;
  if (text || headerText || attachedFiles.length > 0) {
    console.log(' before add message attached files', attachedFiles);

    addMessage(text, 'user', headerText, attachedFiles);

    chatInput.value = '';
    headerMessage.value = '';
    attachmentPreview.innerHTML = '';
    // attachedFiles = [];
    //  Fake bot response
    console.log('attached files', attachfiles);
    setTimeout(() => {
      addMessage('You said: ' + text, 'bot', headerText, attachfiles);
    }, 1000);
    attachedFiles = [];
  }
});

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendBtn.click();
  }
});
// Toggle dropdown visibility
// dotsBtn.addEventListener("click", function (event) {
//   event.preventDefault();
//   event.stopPropagation();

//   // console.log("inside dotsbtn");
//   // const delBtn = createElement("div");
//   // dotsBtn.innerHTML =` <img src="/images/delete2.svg" alt="star" width="20" height="20">`;

//   // dropdownMenu.classList.toggle("show");
// });

// Close dropdown if clicking outside
// document.addEventListener("click", function (e) {
//   if (!dropdownMenu.contains(e.target) && !dotsBtn.contains(e.target)) {
//     dropdownMenu.classList.remove("show");
//   }
// });

// Actions for dropdown options
// document.getElementById("importantMsg").addEventListener("click", function (e) {
//   e.preventDefault();
//   alert("⭐ Viewing Important Messages!");
//   dropdownMenu.classList.remove("show");
// });

// document.getElementById("deleteMsg").addEventListener("click", function (e) {
//   e.preventDefault();
//   const selectedMessages = document.querySelectorAll(".message-v3.selected-v3");
//  if (selectedMessages.length === 0) {
//   alert("No messages selected!");
// } else {
//  if (confirm(`Delete ${selectedMessages.length} selected message(s)?`)) {
//   selectedMessages.forEach(msg => msg.remove());
//  }
// }
//   // alert("🗑️ Deleting Messages...");
//   dropdownMenu.classList.remove("show");
// });

// Function to update the icon based on selected messages
function updateTopIcon() {
  const selectedMessages = document.querySelectorAll('.selected-v3');
  if (selectedMessages.length > 0) {
    // show delete icon when any message is selected
    cardDots.innerHTML = `<img src="/images/delete2.svg" alt="delete" width="20" height="20">`;
    cardDots.classList.add('delete-mode');
  } else {
    // revert to star icon
    cardDots.innerHTML = `<img src="/images/yellow-star.svg" alt="star" width="20" height="20">`;
    cardDots.classList.remove('delete-mode');
  }
}

// --- When any message is clicked ---
document.addEventListener('click', (e) => {
  if (e.target.closest('.message')) {
    // small delay to ensure .selected-v3 class is toggled before updating
    setTimeout(updateTopIcon, 10);
  }
});

// --- When top icon is clicked ---
cardDots.addEventListener('click', () => {
  console.log('inside carddots');
  if (cardDots.classList.contains('delete-mode')) {
    const selectedMessages = document.querySelectorAll('.selected-v3');
    if (selectedMessages.length === 0) {
      //  updateTopIcon();
      return;
    }
    // Ask for confirmation
    const confirmed = confirm(
      `🗑️ Delete ${selectedMessages.length} selected message(s)?`
    );

    if (confirmed) {
      // If confirmed, delete messages
      selectedMessages.forEach((msg) => msg.remove());
      updateTopIcon();
    } else {
      // If cancelled — revert to star and clear selections
      selectedMessages.forEach((msg) => msg.classList.remove('selected-v3'));
      updateTopIcon();
    }

    // if (confirm(`🗑️ Delete ${selectedMessages.length} selected message(s)?`)) {
    //   selectedMessages.forEach(msg => msg.remove());
    //   updateTopIcon();
    // }
  } else {
    // normal mode — you can open dropdown or mark favorites etc.
    alert('⭐ Top star clicked — no messages selected!');
  }
});
