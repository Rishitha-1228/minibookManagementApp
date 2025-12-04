let books = [];
let sortOrder = "asc";
let currentFilter = "All";

const imgURL = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

const bookForm = document.getElementById("bookForm");
const booksContainer = document.getElementById("booksContainer");
const sortBtn = document.getElementById("sortBtn");
const filterSelect = document.getElementById("filterCategory");

if (bookForm) {
    bookForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const author = document.getElementById("author").value.trim();
        const category = document.getElementById("category").value;

        if (!title || !author || !category) return alert("Fill all fields");

        books.push({
            id: Date.now().toString(),
            title,
            author,
            category,
            imageUrl: imgURL
        });

        document.getElementById("title").value = "";
        document.getElementById("author").value = "";
        document.getElementById("category").value = "";

        renderBooks();
    });
}

if (sortBtn) {
    sortBtn.addEventListener("click", function () {
        sortOrder = sortOrder === "asc" ? "desc" : "asc";
        sortBtn.textContent =
            sortOrder === "asc" ? "Sort: A → Z" : "Sort: Z → A";
        renderBooks();
    });
}

if (filterSelect) {
    filterSelect.addEventListener("change", function () {
        currentFilter = filterSelect.value;
        renderBooks();
    });
}

function renderBooks() {
    booksContainer.innerHTML = "";

    let filtered = books.filter((b) =>
        currentFilter === "All" ? true : b.category === currentFilter
    );

    filtered.sort((a, b) =>
        sortOrder === "asc"
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title)
    );

    filtered.forEach((book) => {
        let card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
      <img src="${book.imageUrl}">
      <div class="book-title">${book.title}</div>
      <div class="book-author">Author: ${book.author}</div>
      <div class="book-category">Category: ${book.category}</div>
    `;

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = () => {
            books = books.filter((b) => b.id !== book.id);
            renderBooks();
        };

        card.appendChild(btn);
        booksContainer.appendChild(card);
    });
}
