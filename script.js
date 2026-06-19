const title = document.getElementById("title").value;
const author = document.getElementById("author").value;
const pages = document.getElementById("pages").value;
const isRead = document.getElementById("isRead").checked;

const myLibrary = [];

function Book(title, author, noOfPages, isRead) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.noOfPages = noOfPages;
  this.isRead = isRead;
  this.info = function () {
    return `${this.title} by ${this.author}, ${this.noOfPages} pages, ${this.isRead ? "has read it" : "not read yet"}`;
  };
}

function addBookToLibrary() {
  // take params, create a book then store it in the array
}
