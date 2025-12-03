const arrQuotes = [
    "Believe you can and you're halfway there.",
    "Success is the sum of small efforts repeated day in and day out.",
    "Your only limit is your mind.",
    "Dream big, start small, act now.",
    "Don't stop when you're tired; stop when you're done.",
    "Great things never come from comfort zones.",
    "Push yourself, because no one else will do it for you.",
    "Failures are the stepping stones to success.",
    "The harder you work for something, the greater you'll feel when you achieve it.",
    "Doubt kills more dreams than failure ever will.",
    "Discipline is choosing what you want most over what you want now.",
    "Every day is a new beginning. Take a deep breath and start again.",
    "It's never too late to be what you might have been.",
    "Action is the foundational key to all success.",
    "Your future is created by what you do today, not tomorrow.",
    "If you get tired, learn to rest, not to quit.",
    "Success doesn't come from what you do occasionally"
];


const quote = document.querySelector('h1');
const button = document.querySelector('button');

button.addEventListener('click' , () => {
    const index = Math.floor(Math.random()*17);
    quote.textContent = arrQuotes[index];
})



