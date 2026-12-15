
/* LOGIN FUNCTIONALITY */

const loginForm = document.getElementById("loginForm");

const validRollNumbers = [
    "26K61A4211",
    "26K61A4212",
    "26K61A4213",
    "26K61A4214",
    "26K61A4215"
];

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username")
        .value.trim().toUpperCase();

    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    if (validRollNumbers.includes(username) && password.length >= 4) {

        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("studentName", username);

        message.style.color = "green";
        message.textContent = "Login successful!";

        showHome();

    } else {

        message.style.color = "red";
        message.textContent =
            "Invalid roll number or password. Please try again.";

    }

});


/* SHOW HOME PAGE */

function showHome() {

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("mainWebsite")
        .classList.remove("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

}


/* LOGOUT FUNCTION */

function logout() {

    sessionStorage.removeItem("loggedIn");
    sessionStorage.removeItem("studentName");

    document.getElementById("mainWebsite")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");

    document.getElementById("loginMessage").textContent = "";

}


/* BOOK DATABASE */

const books = [

    {
        id: 1,
        title: "Python Programming",
        author: "Guido van Rossum",
        category: "Programming",
        icon: "🐍",
        description: "Learn Python programming from basics."
    },

    {
        id: 2,
        title: "Java Programming",
        author: "James Gosling",
        category: "Programming",
        icon: "☕",
        description: "Learn object oriented programming."
    },

    {
        id: 3,
        title: "Artificial Intelligence",
        author: "Stuart Russell",
        category: "Technology",
        icon: "🤖",
        description: "Explore artificial intelligence."
    },

    {
        id: 4,
        title: "Database Management",
        author: "Raghu Ramakrishnan",
        category: "Database",
        icon: "🗄️",
        description: "Understand database concepts and SQL."
    },

    {
        id: 5,
        title: "Physics Fundamentals",
        author: "David Halliday",
        category: "Science",
        icon: "🔬",
        description: "Study fundamental physics concepts."
    },

    {
        id: 6,
        title: "Engineering Mathematics",
        author: "B. S. Grewal",
        category: "Mathematics",
        icon: "📐",
        description: "Learn engineering mathematics."
    },

    {
        id: 7,
        title: "Web Development",
        author: "Jon Duckett",
        category: "Programming",
        icon: "💻",
        description: "Learn HTML, CSS and JavaScript."
    },

    {
        id: 8,
        title: "Business Management",
        author: "Stephen Robbins",
        category: "Business",
        icon: "📊",
        description: "Learn management concepts."
    },

    {
        id: 9,
        title: "Machine Learning",
        author: "Tom Mitchell",
        category: "Technology",
        icon: "🧠",
        description: "Understand machine learning concepts."
    },

    {
        id: 10,
        title: "Computer Networks",
        author: "Andrew Tanenbaum",
        category: "Technology",
        icon: "🌐",
        description: "Learn computer networking."
    }

];


/* READING LIST STORAGE */

let readingList = JSON.parse(
    localStorage.getItem("readingList")
) || [];


/* DISPLAY BOOKS */

function displayBooks(bookArray, elementId) {

    const container = document.getElementById(elementId);

    container.innerHTML = "";

    if (bookArray.length === 0) {

        container.textContent = "No books found.";

        return;
    }

    bookArray.forEach(book => {

        const card = document.createElement("div");

        card.className = "book-card";

        const icon = document.createElement("div");
        icon.className = "book-icon";
        icon.textContent = book.icon;

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const category = document.createElement("p");
        category.textContent = "Category: " + book.category;

        const description = document.createElement("p");
        description.textContent = book.description;

        const button = document.createElement("button");
        button.textContent = "Add to Reading List";

        button.addEventListener("click", () => {
            addToList(book.id);
        });

        card.append(
            icon,
            title,
            author,
            category,
            description,
            button
        );

        container.appendChild(card);

    });

}


/* SEARCH BOOKS */

function searchBooks() {

    const query = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const results = books.filter(book =>

        book.title.toLowerCase().includes(query) ||

        book.author.toLowerCase().includes(query) ||

        book.category.toLowerCase().includes(query)

    );

    displayBooks(results, "bookList");

    document.getElementById("categoryFilter").value = "All";

}


/* FILTER BOOKS */

function filterBooks() {

    const category = document.getElementById("categoryFilter").value;

    const results = category === "All"

        ? books

        : books.filter(book => book.category === category);

    displayBooks(results, "bookList");

}


/* SMART BOOK RECOMMENDATIONS */

function recommendBooks() {

    const interest = document.getElementById("interest").value;

    if (!interest) {

        alert("Please select your favourite subject!");

        return;
    }

    const recommendations = books.filter(book =>

        book.category === interest

    );

    displayBooks(recommendations, "recommendList");

}


/* ADD BOOK TO READING LIST */

function addToList(id) {

    const book = books.find(book => book.id === id);

    if (readingList.some(item => item.id === id)) {

        alert("This book is already in your reading list!");

        return;
    }

    readingList.push(book);

    saveReadingList();

    alert("Book added successfully!");

}


/* SAVE READING LIST */

function saveReadingList() {

    localStorage.setItem(
        "readingList",
        JSON.stringify(readingList)
    );

    displayReadingList();

}


/* DISPLAY READING LIST */

function displayReadingList() {

    const container = document.getElementById("readingList");

    container.innerHTML = "";

    if (readingList.length === 0) {

        container.textContent = "No books added yet.";

        return;
    }

    readingList.forEach(book => {

        const item = document.createElement("div");

        item.className = "reading-item";

        const title = document.createElement("strong");

        title.textContent = book.icon + " " + book.title;

        const button = document.createElement("button");

        button.textContent = "Remove";

        button.className = "remove-btn";

        button.addEventListener("click", () => {
            removeBook(book.id);
        });

        item.append(title, button);

        container.appendChild(item);

    });

}


/* REMOVE BOOK */

function removeBook(id) {

    readingList = readingList.filter(book => book.id !== id);

    saveReadingList();

}


/* INITIALIZE WEBSITE */

document.getElementById("totalBooks").textContent = books.length;

displayBooks(books, "bookList");

displayReadingList();


/* SEARCH USING ENTER KEY */

document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            searchBooks();

        }

    });


/* RESTORE SESSION AFTER PAGE REFRESH */

if (sessionStorage.getItem("loggedIn") === "true") {

    showHome();

}
