const myLibrary = [];
const books = document.querySelector(".books");
const dialog = document.querySelector("#dialog");
const form = dialog.querySelector("form")
const showBtn = document.querySelector("#show-dialog");
const confirmBtn = dialog.querySelector("#confirm-btn");


function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read === true ? "Read" : "Unread";
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
    myLibrary.push(new Book(title, author, pages, read));
}
Book.prototype.toggleRead = function(){
    this.read = this.read === "Read" ? "Unread" : "Read";
}

addBookToLibrary("Hat", "JK", 79878, true);
function displayBooks(){
    books.textContent = ""
    for (let book of myLibrary){
        const card = document.createElement("div");
        const title = document.createElement("p");
        const author = document.createElement("p");
        const pages = document.createElement("p");
        const read = document.createElement("p");
        const remove = document.createElement("button")
        const status = document.createElement("button")
        status.addEventListener("click", ()=>{
            book.toggleRead()
            displayBooks()
        })
        remove.textContent = "Remove"
        status.textContent = "Status"
        title.textContent = `Title: ${book.title}`;
        author.textContent = `Author: ${book.author}`;
        pages.textContent = `Pages: ${book.pages}`;
        read.textContent = `Status: ${book.read}`;
        card.append(title, author, pages, read, remove, status);
        books.appendChild(card)
        card.classList.add("card")
        remove.addEventListener("click", ()=>{
            const index = myLibrary.findIndex((b) => b.id === book.id)
            myLibrary.splice(index, 1)
            displayBooks()
        })
    }
    
}
displayBooks()
showBtn.addEventListener("click", ()=>{
    dialog.showModal();
})
confirmBtn.addEventListener("click", (event)=>{
    event.preventDefault();
    const data = new FormData(form);
    addBookToLibrary(data.get("title"), data.get("author"), data.get("pages"), data.has("read"))
    displayBooks();
    form.reset()
    dialog.close()
})
console.log(myLibrary)