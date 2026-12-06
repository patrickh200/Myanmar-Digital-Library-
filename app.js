
const books = [
    {
        title: "အညာမြေမှချယ်ရီတစ်ပွင့်",
        category: "ဝတ္ထု",
        description: "အညာမြေရဲ့ အမှတ်တရဇာတ်လမ်း။",
        pdf: "./books/book(1).pdf"
    },
    {
        title: "ချစ်တယ်",
        category: "ဝတ္ထု",
        description: "လင်းရောင်စဉ် ရေးသားသောစာအုပ်။",
        pdf: "./books/ချစ်တယ်-လင်းရောင်စဉ်.pdf"
    },
    {
        title: "ညီမလေးရယ် စိုးရိမ်တယ်",
        category: "ဝတ္ထု",
        description: "ဖတ်ရှုရန် စာအုပ်။",
        pdf: "./books/ညီမလေးရယ်စိုးရိမ်တယ်.pdf"
    },
    {
        title: "လျော့တိလျော့ရဲလေးချစ်ခဲ့သည်",
        category: "ဝတ္ထု",
        description: "ဖတ်ရှုရန် စာအုပ်။",
        pdf: "./books/လျော့တိလျော့ရဲလေးချစ်ခဲ့သည်.pdf"
    },
    {
        title: "အမှတ်တရ",
        category: "ဝတ္ထု",
        description: "အမှတ်တရစာအုပ်။",
        pdf: "./books/အမှတ်တရ.pdf"
    }
];

const bookList = document.getElementById("book-list");
const searchInput = document.querySelector(".search input");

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
        category.textContent = "အမျိုးအစား - " + book.category;

        const description = document.createElement("p");
        description.textContent = book.description;

        const readLink = document.createElement("a");
        readLink.href = book.pdf;
        readLink.textContent = "စာဖတ်ရန်";
        readLink.target = "_blank";
        readLink.rel = "noopener noreferrer";

        const downloadLink = document.createElement("a");
        downloadLink.href = book.pdf;
        downloadLink.textContent = "Download";
        downloadLink.download = "";

        card.append(
            title,
            category,
            description,
            readLink,
            downloadLink
        );

        bookList.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const keyword = searchInput.value
        .trim()
        .toLowerCase();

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
