const quotes = [
    {
        category: "Inspiration",
        quote: [
            { authorQuote: "The best way to predict the future is to create it.", authorName: "Peter Drucker" },
            { authorQuote: "Do what you can, with what you have, where you are.", authorName: "Theodore Roosevelt" },
            { authorQuote: "It always seems impossible until it’s done.", authorName: "Nelson Mandela" },
            { authorQuote: "In the middle of every difficulty lies opportunity.", authorName: "Albert Einstein" },
            { authorQuote: "Happiness is not something ready made. It comes from your own actions.", authorName: "Dalai Lama" },
            { authorQuote: "Your time is limited, so don’t waste it living someone else’s life.", authorName: "Steve Jobs" },
            { authorQuote: "Believe you can and you're halfway there.", authorName: "Theodore Roosevelt" },
            { authorQuote: "Dream big and dare to fail.", authorName: "Norman Vaughan" },
            { authorQuote: "The only limit to our realization of tomorrow is our doubts of today.", authorName: "Franklin D. Roosevelt" },
            { authorQuote: "Act as if what you do makes a difference. It does.", authorName: "William James" },
            { authorQuote: "Everything you’ve ever wanted is on the other side of fear.", authorName: "George Addair" },
            { authorQuote: "Turn your wounds into wisdom.", authorName: "Oprah Winfrey" },
            { authorQuote: "Don’t count the days, make the days count.", authorName: "Muhammad Ali" },
            { authorQuote: "Start where you are. Use what you have. Do what you can.", authorName: "Arthur Ashe" },
            { authorQuote: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", authorName: "Ralph Waldo Emerson" }
        ]
    },
    {
        category: "Motivation",
        quote: [
            { authorQuote: "Don’t watch the clock; do what it does. Keep going.", authorName: "Sam Levenson" },
            { authorQuote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", authorName: "Winston Churchill" },
            { authorQuote: "The secret of getting ahead is getting started.", authorName: "Mark Twain" },
            { authorQuote: "Push yourself, because no one else is going to do it for you.", authorName: "Les Brown" },
            { authorQuote: "Great things never come from comfort zones.", authorName: "Roy T. Bennett" },
            { authorQuote: "If you are not willing to risk the usual, you will have to settle for the ordinary.", authorName: "Jim Rohn" },
            { authorQuote: "Do something today that your future self will thank you for.", authorName: "Sean Patrick Flanery" },
            { authorQuote: "Don’t stop when you’re tired. Stop when you’re done.", authorName: "David Goggins" },
            { authorQuote: "The harder you work for something, the greater you’ll feel when you achieve it.", authorName: "Michael Phelps" },
            { authorQuote: "Dream it. Wish it. Do it.", authorName: "C.J. Walker" },
            { authorQuote: "Wake up with determination. Go to bed with satisfaction.", authorName: "Dwayne Johnson" },
            { authorQuote: "Little things make big days.", authorName: "John Wooden" },
            { authorQuote: "It’s going to be hard, but hard does not mean impossible.", authorName: "Eric Thomas" },
            { authorQuote: "Don’t wait for opportunity. Create it.", authorName: "George Bernard Shaw" },
            { authorQuote: "The way to get started is to quit talking and begin doing.", authorName: "Walt Disney" }
        ]
    },
    {
        category: "Love",
        quote: [
            { authorQuote: "Love all, trust a few, do wrong to none.", authorName: "William Shakespeare" },
            { authorQuote: "We accept the love we think we deserve.", authorName: "Stephen Chbosky" },
            { authorQuote: "To love and be loved is to feel the sun from both sides.", authorName: "David Viscott" },
            { authorQuote: "Love is composed of a single soul inhabiting two bodies.", authorName: "Aristotle" },
            { authorQuote: "The best thing to hold onto in life is each other.", authorName: "Audrey Hepburn" },
            { authorQuote: "Love recognizes no barriers.", authorName: "Maya Angelou" },
            { authorQuote: "The giving of love is an education in itself.", authorName: "Eleanor Roosevelt" },
            { authorQuote: "A life without love is like a year without summer.", authorName: "Swedish Proverb" },
            { authorQuote: "Love is when the other person's happiness is more important than your own.", authorName: "H. Jackson Brown Jr." },
            { authorQuote: "We can only learn to love by loving.", authorName: "Iris Murdoch" },
            { authorQuote: "The art of love is largely the art of persistence.", authorName: "Albert Ellis" },
            { authorQuote: "There is always some madness in love.", authorName: "Friedrich Nietzsche" },
            { authorQuote: "At the touch of love, everyone becomes a poet.", authorName: "Plato" },
            { authorQuote: "Love is the only force capable of transforming an enemy into a friend.", authorName: "Martin Luther King Jr." },
            { authorQuote: "True love stories never have endings.", authorName: "Richard Bach" }
        ]
    },
    {
        category: "Humor",
        quote: [
            { authorQuote: "I am so clever that sometimes I don’t understand a single word of what I am saying.", authorName: "Oscar Wilde" },
            { authorQuote: "I am not arguing, I’m just explaining why I’m right.", authorName: "Bill Murray" },
            { authorQuote: "I can resist everything except temptation.", authorName: "Oscar Wilde" },
            { authorQuote: "I am on a seafood diet. I see food and I eat it.", authorName: "Zig Ziglar" },
            { authorQuote: "If you think nobody cares if you’re alive, try missing a couple of payments.", authorName: "Earl Wilson" },
            { authorQuote: "I used to think I was indecisive, but now I’m not so sure.", authorName: "Charlie Chaplin" },
            { authorQuote: "Life is short. Smile while you still have teeth.", authorName: "Mallory Hopkins" },
            { authorQuote: "A day without sunshine is like, you know, night.", authorName: "Steve Martin" },
            { authorQuote: "I told my wife she was drawing her eyebrows too high. She looked surprised.", authorName: "Tim Vine" },
            { authorQuote: "I’m on a whiskey diet. I’ve lost three days already.", authorName: "Tommy Cooper" },
            { authorQuote: "Why don’t scientists trust atoms? Because they make up everything.", authorName: "Richard Feynman" },
            { authorQuote: "I'm not lazy, I’m just on energy-saving mode.", authorName: "Ellen DeGeneres" },
            { authorQuote: "The road to success is always under construction.", authorName: "Lily Tomlin" },
            { authorQuote: "Behind every great man is a woman rolling her eyes.", authorName: "Jim Carrey" },
            { authorQuote: "Common sense is like deodorant. The people who need it most never use it.", authorName: "Chris Rock" }
        ]
    }
];


// Detect OS
function getOS() {
    let userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (/android/i.test(userAgent)) return "Android";
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) return "iOS";
    if (/Win/i.test(userAgent)) return "Windows";
    if (/Mac/i.test(userAgent)) return "macOS";
    if (/Linux/i.test(userAgent)) return "Linux";

    return "Unknown OS";
}

const form = document.querySelector("form");
const authorQuoteElm = document.querySelector(".author_quote");
const authorNameElm = document.querySelector(".author_name");
const generateBtn = document.querySelector(".generate_btn");
const socialMediaElm = document.querySelector(".social_media_icons");

const warnMessage = (msg) => {
    if (document.querySelector(".warn_msg")) return;

    const warnElement = document.createElement("p");
    warnElement.classList.add("warn_msg");
    warnElement.innerHTML = msg;

    generateBtn.parentElement.insertBefore(warnElement, generateBtn);

    gsap.from(warnElement, { y: -10, opacity: 0, duration: 0.4, delay: 0.2 });

    setTimeout(() => {
        gsap.to(warnElement, {
            y: -10,
            duration: 0.4,
            opacity: 0,
            delay: 0.2,
            onComplete: () => warnElement.remove()
        });
    }, 3000);
};

const displayQuote = (authorQuote, authorName) => {
    authorQuoteElm.innerHTML = authorQuote;
    authorNameElm.innerHTML = authorName;
};

const updateQuote = () => {
    const data = new FormData(form);
    const { category } = Object.fromEntries(data.entries());

    if (!category) {
        displayQuote("Your quote will appear here...", "~ Author");
        warnMessage("Select a category then generate quote");
        return;
    }

    const selectedCategory = quotes.find((q) => q.category === category).quote;
    const index = Math.floor(Math.random() * selectedCategory.length);
    const { authorQuote, authorName } = selectedCategory[index];

    displayQuote(authorQuote, authorName);
};

const visitSocialMedia = (event) => {
    if (event.target.tagName === "IMG") {
        const quote = `_"${authorQuoteElm.textContent}"_`;
        const author = `— *${authorNameElm.textContent}*`;
        const message = `${quote}\n${author}`;

        if (quote === `_"Your quote will appear here..."_`) {
            warnMessage("Select a category to share a quote");
            return;
        }

        const os = getOS();
        let whatsappURL = "";

        if (os === "Android" || os === "iOS") {
            // Mobile: open WhatsApp app
            whatsappURL = `https://wa.me/?text=${encodeURIComponent(message)}`;
        } else {
            // Desktop: open WhatsApp Web
            whatsappURL = `https://web.whatsapp.com/send?text=${encodeURIComponent(message)}`;
        }

        window.open(whatsappURL, "_blank");
    }
};

form.addEventListener("input", updateQuote);
generateBtn.addEventListener("click", updateQuote);
socialMediaElm.addEventListener("click", visitSocialMedia);
("click", visitSocialMedia);
