
const form = document.querySelector("#inspirationForm");
const gallery = document.querySelector("#inspirationGallery");
const filter = document.querySelector("#categoryFilter");

const imageUrl = document.querySelector("#imageUrl");
const imageTitle = document.querySelector("#imageTitle");
const imageCategory = document.querySelector("#imageCategory");


form.addEventListener("submit", function(event) {
  event.preventDefault();

  const card = document.createElement("div");
  card.className = "col-12 col-sm-6 col-lg-3 mb-4";

  card.innerHTML = `
    <div class="card h-100">
      <img src="${imageUrl.value}" class="card-img-top" alt="${imageTitle.value}">
      <div class="card-body">
        <h3 class="card-title h5">${imageTitle.value}</h3>
        <p class="card-text">${imageCategory.value}</p>
      </div>
    </div>
  `;

  card.dataset.category = imageCategory.value;
  gallery.appendChild(card);

  form.reset();
});


filter.addEventListener("change", function() {
  const selectedCategory = filter.value;
  const cards = gallery.children;

  for (let card of cards) {
    if (selectedCategory === "All" || card.dataset.category === selectedCategory) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  }
});
