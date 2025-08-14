// Data dummy (bisa diganti dengan fetch API dari backend)
const books = [
  {
    title: "Belajar JavaScript",
    category: "Pemrograman",
    authors: ["Rizki Yoga", "Andi Setiawan"]
  },
  {
    title: "Mengenal Basis Data",
    category: "Database",
    authors: ["Siti Nurhaliza"]
  },
  {
    title: "Desain UI/UX Modern",
    category: "Desain",
    authors: ["Budi Santoso", "Agus Saputra"]
  }
];

const bookList = document.getElementById("bookList");

books.forEach(book => {
  const card = document.createElement("div");
  card.className = "book-card";

  card.innerHTML = `
    <div class="book-title">${book.title}</div>
    <div class="book-category">Kategori: ${book.category}</div>
    <div class="book-authors">Penulis: ${book.authors.join(", ")}</div>
  `;

  bookList.appendChild(card);
});
