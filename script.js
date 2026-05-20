const books = [
  {
    title: "Sita Ramam",
    author: "Hanu Raghavapudi",
    rating: "⭐ 4.9",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop"
  },

  {
    title: "Atomic Habits",
    author: "James Clear",
    rating: "⭐ 4.8",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=800&auto=format&fit=crop"
  },

  {
    title: "Harry Potter",
    author: "J.K. Rowling",
    rating: "⭐ 4.9",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop"
  },

  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    rating: "⭐ 4.7",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop"
  }
];

const booksContainer = document.getElementById("booksContainer");

function displayBooks(bookList){

  booksContainer.innerHTML = "";

  bookList.forEach(book => {

    const bookCard = document.createElement("div");

    bookCard.classList.add("book-card");

    bookCard.innerHTML = `
      <img src="${book.image}">
      
      <div class="book-info">
        <h3>${book.title}</h3>
        <p><b>Author:</b> ${book.author}</p>
        <p class="rating">${book.rating}</p>
      </div>
    `;

    booksContainer.appendChild(bookCard);

  });

}

function searchBooks(){

  const searchValue =
  document.getElementById("searchInput")
  .value
  .toLowerCase();

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchValue)
  );

  displayBooks(filteredBooks);

}

displayBooks(books);