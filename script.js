const form = document.querySelector("form");
const dialog = document.getElementById("add-book");
const libraryContainer = document.querySelector(".library-container");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").checked;

  addBookToLibrary(title, author, pages, isRead);
  form.reset();
  dialog.close();
  console.log(books);
});

const books = [];

function Book(title, author, noOfPages, isRead) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.noOfPages = noOfPages;
  this.isRead = isRead;
  this.info = function () {
    return `${this.title} by ${this.author}, ${this.noOfPages} pages, ${this.isRead ? "has read it" : "not read yet"}`;
  };
}

function addBookToLibrary(title, author, noOfPages, isRead) {
  const book = new Book(title, author, noOfPages, isRead);
  books.push(book);
  displayBook();
}

function cancelButton() {
  form.reset();
  dialog.close();
  displayBook();
}

function displayBook() {
  libraryContainer.textContent = "";
  books.forEach((book) => {
    libraryContainer.appendChild(createBookCard(book));
  });
}

function createBookCard(book) {
  const bookCard = document.createElement("div");
  bookCard.classList.add("book-card");
  bookCard.dataset.id = book.id;
  bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>${book.noOfPages} pages</p>
        <div class="button-group">
          <button class="is-read-button">${book.isRead ? "Read" : "Not Read"}</button>
          <button class="book-remove-button">remove</button>
        </div>
    `;
  return bookCard;
}

libraryContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("is-read-button")) {
    const bookCard = e.target.closest(".book-card");
    isReadButtonClicked(bookCard);
  }
  if (e.target.classList.contains("book-remove-button")) {
    const bookCard = e.target.closest(".book-card");
    const bookCardId = bookCard.dataset.id;
    const bookIndex = books.findIndex((book) => {
      return book.id === bookCardId;
    });
    books.splice(bookIndex, 1);
    bookCard.remove();
  }
});

function generateRandomBooks() {
  addBookToLibrary("fadfsa", "fadf", 3423, true);
  addBookToLibrary("fadfsa", "fadf", 3423, true);
  addBookToLibrary("fadfsa", "fadf", 3423, true);
  addBookToLibrary("fadfsa", "fadf", 3423, true);
  addBookToLibrary("fadfsa", "fadf", 3423, true);
  displayBook();
}
// generateRandomBooks();

function isReadButtonClicked(bookCard) {
  const bookCardId = bookCard.dataset.id;
  const isReadButton = bookCard.querySelector(".is-read-button");
  const book = books.find((book) => {
    return book.id === bookCardId;
  });
  book.isRead = !book.isRead;
  if (book.isRead === true) {
    isReadButton.textContent = "Read";
  } else {
    isReadButton.textContent = "Not Read";
  }
}
