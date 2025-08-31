const myLibrary = [];

function Book(title, author, pages, readStatus) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.readStatus = readStatus;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, readStatus) {
    carte = new Book(title, author, pages, readStatus);
    myLibrary.push(carte);
}

const shelf = document.querySelector(".shelf");

function createBook(poz){
    const book = document.createElement("div");

    const title = document.createElement("div");
    title.setAttribute("class", "title");
    title.textContent = myLibrary[poz].title;
    book.appendChild(title);

    const author = document.createElement("div");
    author.setAttribute("class", "author");
    author.textContent = myLibrary[poz].author;
    book.appendChild(author);

    const pages = document.createElement("div");
    pages.setAttribute("class", "pages");
    pages.textContent = `Pages: ${myLibrary[poz].pages}`;
    book.appendChild(pages);
    
    const status = document.createElement("div");
    status.setAttribute("class", "status");
    status.textContent = `Status: ${myLibrary[poz].readStatus}`;
    book.appendChild(status);

    const trash = document.createElement("div");
    const trashButton = document.createElement("button");
    trash.setAttribute("class", "trash");
    trash.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\" fill=\"#1f1f1f\"><path d=\"M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z\"/></svg>";
    trashButton.appendChild(trash);
    book.appendChild(trashButton);
    
    trashButton.addEventListener("click", () => {
        book.remove();
        console.log(myLibrary);
    });

    book.setAttribute("class", "book");
    shelf.appendChild(book);
}


function exitAddBook(){
    const menu = document.querySelector(".menu");
    menu.classList.toggle("acctive");
    if(menu.classList.contains("acctive") === true ){
        menu.style.cssText = "display:none;";
    }
    else{
    menu.style.cssText = "";
    }
}

const add = document.querySelector("#add");
add.addEventListener("click", () => {
    exitAddBook();
});

const saveBtn = document.querySelector("#save");
saveBtn.addEventListener("click", () => {
    const title = document.querySelector("#title");
    const author = document.querySelector("#author");
    const pages = document.querySelector("#pages");

    const check_read = document.querySelector("#read");
    const check_unread = document.querySelector("#unread");
    let check_box="";
    if(check_read.checked === true) check_box = check_read.value;
    else    check_box = check_unread.value;

    addBookToLibrary(title.value,author.value,pages.value,check_box);
    createBook(myLibrary.length-1);
    exitAddBook();
    title.value=""; author.value=""; pages.value="";
});

const back = document.querySelector("#back");
back.addEventListener("click", () => {
    exitAddBook();
});


addBookToLibrary("Harry Potter","J. K. Rowling","123","read");
createBook(0);



