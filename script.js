document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("eventForm");
  const container = document.getElementById("eventContainer");
  const clearAllBtn = document.getElementById("clearAll");
  const addSampleBtn = document.getElementById("addSample");

  function removeEmptyMessage() {
    const msg = document.querySelector(".empty-msg");
    if (msg) msg.remove();
  }

  function showEmptyMessage() {
    if (container.children.length === 0) {
      container.innerHTML = `<p class="empty-msg">No events yet. Add your first event!</p>`;
    }
  }

  function createEventCard(title, date, category, description) {
    removeEmptyMessage();

    const card = document.createElement("div");
    card.classList.add("event-card");

    card.innerHTML = `
      <button class="delete-icon">✕</button>
      <h3>${title}</h3>
      <p>📅 ${date}</p>
      <p><span class="tag">${category}</span></p>
      <p>${description}</p>
    `;

    container.appendChild(card);
  }

  // Add Event
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;

    if (!title || !date) {
      alert("Please fill required fields!");
      return;
    }

    createEventCard(title, date, category, description);
    form.reset();
  });

  // Event Delegation
  container.addEventListener("click", (e) => {

    const card = e.target.closest(".event-card");
    if (!card) return;

    // If cross clicked → delete
    if (e.target.classList.contains("delete-icon")) {
      card.remove();
      showEmptyMessage();
      return;
    }

    // If card clicked → mark complete
    card.classList.toggle("completed");

  });

  // Clear All
  clearAllBtn.addEventListener("click", () => {
    container.innerHTML = "";
    showEmptyMessage();
  });

  // Add Sample Events
  addSampleBtn.addEventListener("click", () => {
    createEventCard("Emifest", "2026-01-22", "Social", "Sample event description here.");
  });

});
