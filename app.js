const books = [
    {
        title: "မြန်မာ့သမိုင်း",
        category: "သမိုင်း",
        description: "မြန်မာ့သမိုင်းကြောင်းကို လေ့လာဖတ်ရှုရန်။",
        pdf: ""
    },
    {
        title: "သိပ္ပံပညာ",
        category: "သိပ္ပံ",
        description: "သိပ္ပံပညာဆိုင်ရာ ဗဟုသုတများ။",
        pdf: ""
    },
    {
        title: "ဝတ္ထုစာအုပ်",
        category: "ဝတ္ထု",
        description: "စိတ်ဝင်စားဖွယ် ဝတ္ထုစာအုပ်များ။",
        pdf: ""
    }
];

const bookList = document.getElementById("book-list");
const searchInput = document.querySelector(
    ".search input"
);

function displayBooks(items) {
    bookList.innerHTML = "";

    if (items.length === 0) {
        bookList.textContent = "စာအုပ်မတွေ့ပါ။";
        return;
    }

    items.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const category = document.createElement("p");
        category.textContent = book.category;

        const description = document.createElement("p");
        description.textContent = book.description;

        card.append(title, category, description);

        if (book.pdf) {
            const link = document.createElement("a");
            link.href = book.pdf;
            link.textContent = "စာဖတ်ရန် / Download";
            link.target = "_blank";
            link.rel = "noopener";
            card.appendChild(link);
        }

        bookList.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();

    const filtered = books.filter(book =>
        book.title.toLowerCase().includes(keyword) ||
        book.category.toLowerCase().includes(keyword)
    );

    displayBooks(filtered);
});

displayBooks(books);
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => console.log("Library is ready"))
            .catch(error => console.error(error));
    });
}
