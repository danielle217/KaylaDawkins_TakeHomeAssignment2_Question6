// Array of famous quotes
const quotes = [
    "'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.' — Pride and Prejudice by Jane Austen",
    "'Just keep swimming.' — Finding Nemo",
    "'Life is like a box of chocolates, you never know what you're gonna get.' — Forrest Gump",
    "'Keep your friends close, but your enemies closer.' — The Godfather Part II",
    "'I'm gonna make him an offer he can't refuse.' — The Godfather",
    "'To infinity and beyond!' — Toy Story",
    "'Believe you can and you're halfway there.' — Theodore Roosevelt",
    "'The way to get started is to quit talking and begin doing.' — Walt Disney",
    "'To be, or not to be, that is the question.' — William Shakespeare",
    "'It is never too late to be what you might have been.' — George Eliot"
]

// Event listener for the quote button
const quoteBtn = document.getElementById('Btn');
quoteBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById('quote').value = quotes[randomIndex];
});

