// Shared helpers
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const state = {
  loggedIn: localStorage.getItem("tt_loggedIn") === "true",
  userName: localStorage.getItem("tt_userName") || "Traveler",
  sliderIndex: 0,
};

// Format price based on currency
function formatPrice(price, currency) {
  if (currency === "NPR") {
    // Format NPR with commas for thousands
    return `रु ${price.toLocaleString('en-IN')}`;
  }
  // Default to USD
  return `$${price.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  setupAuthUI();
  initNavActions();
  initImageUpload();
  initHomeSlider();
  initDestinationGrid();
  initDetailGallery();
  initBookingForm();
  initBookingHistory();
  initReviews();
  initAdmin();
});

function setupAuthUI() {
  $$(".auth-guest").forEach((el) => {
    el.style.display = state.loggedIn ? "none" : "inline-flex";
  });
  $$(".auth-user").forEach((el) => {
    el.style.display = state.loggedIn ? "inline-flex" : "none";
  });
  $$(".user-name").forEach((el) => (el.textContent = state.userName));
}

function initNavActions() {
  $$(".logout-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      localStorage.removeItem("tt_loggedIn");
      window.location.href = "login.html";
    })
  );
}

// ----- Home slider -----
function initHomeSlider() {
  const slider = $(".slider");
  if (!slider) return;
  const track = slider.querySelector(".slide-track");
  let index = 0;
  const slides = destinations.slice(0, 5);
  track.innerHTML = slides
    .map(
      (d) => `<article class="card destination-card">
        <img src="${d.image}" alt="${d.name}">
        <h3>${d.name}</h3>
        <div class="meta">
          <span class="tag">${d.category}</span>
          <span class="rating">★ ${d.rating}</span>
        </div>
        <p class="muted">${d.days} days · ${d.location}</p>
        <div class="meta">
          <span class="price">${formatPrice(d.price, d.currency)}</span>
          <a class="btn outline" href="destination-detail.html">View</a>
        </div>
      </article>`
    )
    .join("");

  const update = () => {
    const width = slider.clientWidth;
    track.style.transform = `translateX(-${index * (width / 1.05)}px)`;
  };

  $(".next-slide")?.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    update();
  });
  $(".prev-slide")?.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    update();
  });

  window.addEventListener("resize", update);
}

// ----- Destination listing -----
function initDestinationGrid() {
  const grid = $("#destGrid");
  if (!grid) return;

  const render = (list) => {
    grid.innerHTML = list
      .map(
        (d) => `<article class="card destination-card">
        <img src="${d.image}" alt="${d.name}">
        <div class="tag">${d.location}</div>
        <h3>${d.name}</h3>
        <p class="muted">${d.days} days · ${d.category}</p>
        <div class="meta">
          <span class="price">${formatPrice(d.price, d.currency)}</span>
          <span class="rating">★ ${d.rating}</span>
        </div>
        <div class="meta">
          <a class="btn outline" href="destination-detail.html">Details</a>
          <a class="btn" href="booking.html">Book</a>
        </div>
      </article>`
      )
      .join("");
  };

  const applyFilters = () => {
    const search = $("#searchDest").value.toLowerCase();
    const category = $("#filterCategory").value;
    const location = $("#filterLocation").value;
    const price = Number($("#filterPrice").value || 2000);

    const filtered = destinations.filter((d) => {
      const matchText =
        d.name.toLowerCase().includes(search) ||
        d.location.toLowerCase().includes(search);
      const matchCat = !category || d.category === category;
      const matchLoc = !location || d.location === location;
      // Convert NPR to USD for price comparison (1 USD ≈ 133 NPR)
      const priceInUSD = d.currency === "NPR" ? d.price / 133 : d.price;
      const matchPrice = priceInUSD <= price;
      return matchText && matchCat && matchLoc && matchPrice;
    });
    render(filtered);
  };

  ["input", "change"].forEach((ev) => {
    $("#searchDest").addEventListener(ev, applyFilters);
    $("#filterCategory").addEventListener(ev, applyFilters);
    $("#filterLocation").addEventListener(ev, applyFilters);
    $("#filterPrice").addEventListener(ev, applyFilters);
  });

  render(destinations);
}

// ----- Destination detail -----
function initDetailGallery() {
  const gallery = $("#detailGallery");
  if (!gallery) return;
  const slides = destinations.slice(0, 4);
  let current = 0;

  const render = () => {
    gallery.querySelector("img").src = slides[current].image;
    gallery.querySelector(".caption").textContent = slides[current].name;
  };
  $("#galleryNext")?.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    render();
  });
  $("#galleryPrev")?.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    render();
  });
  render();
}

// ----- Booking form -----
function initBookingForm() {
  const form = $("#bookingForm");
  if (!form) return;
  const priceEl = $("#priceOutput");
  const nameInput = $("#fullName");
  const emailInput = $("#email");
  const destSelect = $("#destinationSelect");

  // Populate destination dropdown dynamically
  if (destSelect) {
    destSelect.innerHTML = destinations
      .map((d) => `<option value="${d.id}">${d.name}</option>`)
      .join("");
  }

  // Mock auto-fill
  nameInput.value = state.userName;
  emailInput.value = `${state.userName.toLowerCase().replace(" ", ".")}@mail.com`;

  const calc = () => {
    const destinationId = Number($("#destinationSelect").value);
    const guests = Number($("#guests").value || 1);
    const dest = destinations.find((d) => d.id === destinationId) || destinations[0];
    const total = dest.price * guests;
    priceEl.textContent = formatPrice(total, dest.currency);
  };

  ["change", "input"].forEach((ev) => {
    $("#destinationSelect").addEventListener(ev, calc);
    $("#guests").addEventListener(ev, calc);
  });
  calc();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    openModal("Booking confirmed! A confirmation email was sent.");
  });
}

// ----- Booking history -----
function initBookingHistory() {
  const list = $("#bookingList");
  if (!list) return;
  const badgeClass = (status) => {
    if (status === "Completed") return "success";
    if (status === "Upcoming") return "warning";
    return "danger";
  };
  list.innerHTML = bookings
    .map(
      (b) => `<article class="card inline" data-id="${b.id}">
      <div style="flex:1">
        <h4>${b.destination}</h4>
        <p class="muted">${b.date} · ${b.guests} guests</p>
      </div>
      <span class="badge ${badgeClass(b.status)}">${b.status}</span>
      <button class="btn outline cancel-btn">Cancel</button>
    </article>`
    )
    .join("");

  list.addEventListener("click", (e) => {
    if (e.target.classList.contains("cancel-btn")) {
      e.target.closest("article").querySelector(".badge").textContent = "Cancelled";
      e.target.closest("article").querySelector(".badge").className =
        "badge danger";
    }
  });
}

// ----- Reviews -----
function initReviews() {
  const list = $("#reviewList");
  const form = $("#reviewForm");
  const stars = $$(".star");

  if (list) {
    list.innerHTML = reviews
      .map(
        (r) => `<article class="card review-card">
        <div class="author">
          <img class="avatar" src="${r.avatar}" alt="${r.user}">
          <div>
            <strong>${r.user}</strong>
            <div class="rating">★ ${r.rating}</div>
          </div>
        </div>
        <p>${r.comment}</p>
      </article>`
      )
      .join("");
  }

  let currentRating = 0;
  stars.forEach((star, idx) => {
    star.addEventListener("click", () => {
      currentRating = idx + 1;
      stars.forEach((s, i) => s.classList.toggle("active", i < currentRating));
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentRating) {
      openModal("Please choose a star rating before submitting.");
      return;
    }
    openModal("Review submitted! Thank you for your feedback.");
    form.reset();
    stars.forEach((s) => s.classList.remove("active"));
    currentRating = 0;
  });
}

// ----- Auth forms -----
const handleAuthForms = () => {
  const loginForm = $("#loginForm");
  const registerForm = $("#registerForm");

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#loginEmail").value;
    const pass = $("#loginPassword").value;
    if (!email.includes("@") || pass.length < 4) {
      openModal("Enter a valid email and a password with 4+ characters.");
      return;
    }
    localStorage.setItem("tt_loggedIn", "true");
    localStorage.setItem("tt_userName", email.split("@")[0]);
    window.location.href = "index.html";
  });

  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#regName").value.trim();
    const email = $("#regEmail").value.trim();
    const pass = $("#regPassword").value.trim();
    if (!name || !email.includes("@") || pass.length < 4) {
      openModal("Fill all fields correctly to continue.");
      return;
    }
    localStorage.setItem("tt_loggedIn", "true");
    localStorage.setItem("tt_userName", name);
    window.location.href = "index.html";
  });
};
handleAuthForms();

// ----- Upload preview -----
function initImageUpload() {
  const input = $("#profileImage");
  const preview = $("#profilePreview");
  if (!input || !preview) return;
  input.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      preview.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ----- Modal -----
function openModal(message) {
  const modal = $("#modal");
  if (!modal) return;
  modal.querySelector(".modal-message").textContent = message;
  modal.classList.add("active");
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal") || e.target.classList.contains("close-modal")) {
    $("#modal")?.classList.remove("active");
  }
});

// ----- Admin -----
function initAdmin() {
  const destTable = $("#adminDest");
  const userTable = $("#adminUsers");
  const notifyList = $("#notifyList");
  const reportList = $("#reportList");

  if (destTable) {
    destTable.innerHTML = destinations
      .map(
        (d) => `<tr>
        <td>${d.name}</td>
        <td>${d.location}</td>
        <td>${d.category}</td>
        <td>${formatPrice(d.price, d.currency)}</td>
        <td><button class="btn outline" data-action="edit">Edit</button></td>
      </tr>`
      )
      .join("");
  }

  if (userTable) {
    const users = ["Anita", "Michael", "Sara", "Devon"];
    userTable.innerHTML = users
      .map(
        (u) => `<tr>
        <td>${u}</td>
        <td>${u.toLowerCase()}@mail.com</td>
        <td><button class="pill-toggle" data-state="active">Block</button></td>
      </tr>`
      )
      .join("");
    userTable.addEventListener("click", (e) => {
      if (e.target.classList.contains("pill-toggle")) {
        const btn = e.target;
        const blocked = btn.dataset.state === "blocked";
        btn.dataset.state = blocked ? "active" : "blocked";
        btn.textContent = blocked ? "Block" : "Unblock";
      }
    });
  }

  if (notifyList) {
    notifyList.innerHTML = notifications
      .map((n) => `<article class="card"><h4>${n.title}</h4><p>${n.detail}</p></article>`)
      .join("");
  }

  if (reportList) {
    reportList.innerHTML = `
      <article class="card inline"><div>Monthly Bookings</div><button class="btn outline">View</button></article>
      <article class="card inline"><div>User Growth</div><button class="btn outline">View</button></article>
      <article class="card inline"><div>Revenue Forecast</div><button class="btn outline">View</button></article>
    `;
  }
}

