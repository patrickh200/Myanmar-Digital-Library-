
const books = [
    {
        title: "အညာမြေမှချယ်ရီတစ်ပွင့်",
        category: "ဝတ္ထု",
        pdf: "./books/book.pdf"
    },
    {
        title: "ချစ်တယ် - လင်းရောင်စဉ်",
        category: "ဝတ္ထု",
        pdf: "./books/ချစ်တယ်-လင်းရောင်စင်.pdf"
    },
    {
        title: "ညီမလေးရယ် စိုးရိမ်တယ်",
        category: "ဝတ္ထု",
        pdf: "./books/ညီမေလးရယ္_စုိးရိမ္မိတယ္.pdf"
    },
    {
        title: "လျော့တိလျော့ရဲလေးချစ်ခဲ့သည်",
        category: "ဝတ္ထု",
        pdf: "./books/သိုးဆောင်း_လျော့တိလျော့ရဲလေးချစ်ခဲ့သည်.pdf"
    },
    {
        title: "အမှတ်တရ",
        category: "ဝတ္ထု",
        pdf: "./books/အမှတ်တရ-ဂျူး.pdf"
    }
];

const bookList = document.getElementById("book-list");
const searchInput = document.querySelector(".search input");

function displayBooks(items) {
    bookList.innerHTML = "";

    items.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>${book.category}</p>
            <a href="${book.pdf}" target="_blank" rel="noopener">
                စာဖတ်ရန်
            </a>
        `;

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
        navigator.serviceWorker.register("./sw.js");
    });
}
