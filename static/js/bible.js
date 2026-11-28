/* Javascript file that uses bible-api.com */

// Variables from HTML
const form = document.querySelector(".verse-search-form");
const input = document.querySelector(".verse-search-input");
const reference = document.querySelector(".bible-verses-card h1");
const quote = document.querySelector(".bible-verses-card p");

// Actions
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ref = input.value.trim();
    if (!ref) return;
    reference.textContent = "Loading...";
    quote.textContent = "";
    try {
        const res = await fetch(`https://bible-api.com/${encodeURIComponent(ref)}?translation=kjv`);
        const data = await res.json();

        if (!res.ok || data.error){
            reference.textContent = "Not Found";
            quote.textContent = data.error || "Try a reference like John 3:16";
            return;
        }
        reference.textContent = `${data.reference} KJV`;
        quote.textContent = data.text.trim();
    }
    catch {
        reference.textContent = "Error";
        quote.textContent = "Couldn't retrieve verse.";
    }
}); 
