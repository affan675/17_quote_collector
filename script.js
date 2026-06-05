// ===================== QUOTES DATA =====================
// Original 110 quotes (now using let so we can merge extras)
let quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Get busy living or get busy dying.", author: "Stephen King" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas Edison" },
  { text: "If you want to live a happy life, tie it to a goal, not to people or things.", author: "Albert Einstein" },
  { text: "Never let the fear of striking out keep you from playing the game.", author: "Babe Ruth" },
  { text: "Money and success don't change people; they merely amplify what is already there.", author: "Will Smith" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "Not how long, but how well you have lived is the main thing.", author: "Seneca" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius" },
  { text: "In the end, it's not the years in your life that count. It's the life in your years.", author: "Abraham Lincoln" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Our greatest glory is not in never falling, but in rising every time we fall.", author: "Confucius" },
  { text: "Everything has beauty, but not everyone sees it.", author: "Confucius" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Strong minds discuss ideas; average minds discuss events; weak minds discuss people.", author: "Socrates" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
  { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle" },
  { text: "It is the mark of an educated mind to be able to entertain a thought without accepting it.", author: "Aristotle" },
  { text: "Patience is bitter, but its fruit is sweet.", author: "Jean-Jacques Rousseau" },
  { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "If life were predictable it would cease to be life, and be without flavor.", author: "Eleanor Roosevelt" },
  { text: "Life is what we make it, always has been, always will be.", author: "Grandma Moses" },
  { text: "You will face many defeats in life, but never let yourself be defeated.", author: "Maya Angelou" },
  { text: "Go confidently in the direction of your dreams! Live the life you've imagined.", author: "Henry David Thoreau" },
  { text: "Keep smiling, because life is a beautiful thing and there's so much to smile about.", author: "Marilyn Monroe" },
  { text: "Life is a long lesson in humility.", author: "James M. Barrie" },
  { text: "Do not take life too seriously. You will never get out of it alive.", author: "Elbert Hubbard" },
  { text: "The good life is a process, not a state of being.", author: "Carl Rogers" },
  { text: "Live in the sunshine, swim the sea, drink the wild air.", author: "Ralph Waldo Emerson" },
  { text: "The secret of success is to do the common thing uncommonly well.", author: "John D. Rockefeller Jr." },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill" },
  { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
  { text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson" },
  { text: "Opportunity is missed by most people because it is dressed in overalls and looks like work.", author: "Thomas Edison" },
  { text: "If you really look closely, most overnight successes took a long time.", author: "Steve Jobs" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "It is never too late to be what you might have been.", author: "George Eliot" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Courage is not having the strength to go on; it is going on when you don't have the strength.", author: "Theodore Roosevelt" },
  { text: "I can't change the direction of the wind, but I can adjust my sails to always reach my destination.", author: "Jimmy Dean" },
  { text: "Nothing is impossible, the word itself says 'I'm possible'!", author: "Audrey Hepburn" },
  { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "The question isn't who is going to let me; it's who is going to stop me.", author: "Ayn Rand" },
  { text: "Change your thoughts and you change your world.", author: "Norman Vincent Peale" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
  { text: "We may encounter many defeats but we must not be defeated.", author: "Maya Angelou" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  { text: "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.", author: "Christian D. Larson" },
  { text: "You define your own life. Don't let other people write your script.", author: "Oprah Winfrey" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
  { text: "The only way to achieve the impossible is to believe it is possible.", author: "Charles Kingsleigh" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Either you run the day, or the day runs you.", author: "Jim Rohn" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
  { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "Little things make big days.", author: "Unknown" },
  { text: "Make each day your masterpiece.", author: "John Wooden" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Keep going. Everything you need will come to you at the perfect time.", author: "Unknown" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The only limit is your mind.", author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Unknown" },
  { text: "Success doesn't come from what you do occasionally, it comes from what you do consistently.", author: "Marie Forleo" },
  { text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "If you can dream it, you can do it.", author: "Walt Disney" },
  { text: "Work hard in silence, let your success be your noise.", author: "Frank Ocean" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "Don't wish it were easier. Wish you were better.", author: "Jim Rohn" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "The secret to success is to know something nobody else knows.", author: "Aristotle Onassis" },
  { text: "I never dreamed about success. I worked for it.", author: "Estée Lauder" },
  { text: "The difference between who you are and who you want to be is what you do.", author: "Unknown" },
  { text: "Do what you love and the money will follow.", author: "Marsha Sinetar" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "You are the average of the five people you spend the most time with.", author: "Jim Rohn" },
  { text: "Dream it. Believe it. Build it.", author: "Unknown" },
  { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" }
];

// ---- Merge extra quotes if the external file is loaded ----
if (typeof extraQuotes !== 'undefined') {
  quotes = quotes.concat(extraQuotes);
}


// ===================== DOM ELEMENTS =====================
const preloader = document.getElementById('preloader');
const randomSection = document.getElementById('randomSection');
const browseSection = document.getElementById('browseSection');
const displayQuote = document.getElementById('displayQuote');
const displayAuthor = document.getElementById('displayAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const copyQuoteBtn = document.getElementById('copyQuoteBtn');
const navRandom = document.getElementById('navRandom');
const navBrowse = document.getElementById('navBrowse');
const searchInput = document.getElementById('searchInput');
const quotesGrid = document.getElementById('quotesGrid');
const pagination = document.getElementById('pagination');
const copyToast = document.getElementById('copyToast');
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');
const themeToggle = document.getElementById('themeToggle');       // ← new
const themeIcon = themeToggle.querySelector('.theme-icon');      // ← new


// ===================== CUSTOM CURSOR =====================
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
});
// Slight delay for the dot (trailing effect)
document.addEventListener('mousemove', (e) => {
  setTimeout(() => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
  }, 30);
});


// ===================== PRELOADER =====================
window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.classList.add('hidden');
    getRandomQuote();               // show a random quote after load
    renderFilteredQuotes();         // prepare browse list
  }, 800);
});


// ===================== RANDOM QUOTE =====================
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  currentQuoteIndex = randomIndex;
  const q = quotes[randomIndex];
  displayQuote.textContent = q.text;
  displayAuthor.textContent = `— ${q.author}`;
}

newQuoteBtn.addEventListener('click', getRandomQuote);


// ===================== COPY TO CLIPBOARD =====================
copyQuoteBtn.addEventListener('click', () => {
  const textToCopy = `"${displayQuote.textContent}" — ${displayAuthor.textContent.replace('— ', '')}`;
  navigator.clipboard.writeText(textToCopy).then(() => {
    copyToast.classList.add('show');
    setTimeout(() => copyToast.classList.remove('show'), 1500);
  });
});


// ===================== NAVIGATION =====================
navRandom.addEventListener('click', () => {
  randomSection.classList.add('active');
  browseSection.classList.remove('active');
  navRandom.classList.add('active');
  navBrowse.classList.remove('active');
  if (!displayQuote.textContent || displayQuote.textContent === "Click \"New Quote\" to start") {
    getRandomQuote();
  }
});

navBrowse.addEventListener('click', () => {
  browseSection.classList.add('active');
  randomSection.classList.remove('active');
  navBrowse.classList.add('active');
  navRandom.classList.remove('active');
  renderFilteredQuotes();
});


// ===================== BROWSE & SEARCH =====================
searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase().trim();
  filteredQuotes = quotes.filter(q =>
    q.text.toLowerCase().includes(term) || q.author.toLowerCase().includes(term)
  );
  currentPage = 1;
  renderFilteredQuotes();
});

function renderFilteredQuotes() {
  const start = (currentPage - 1) * quotesPerPage;
  const paginated = filteredQuotes.slice(start, start + quotesPerPage);
  quotesGrid.innerHTML = '';

  if (paginated.length === 0) {
    quotesGrid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:#aaa;">No matching quotes found.</p>';
    pagination.innerHTML = '';
    return;
  }

  paginated.forEach((q) => {
    const div = document.createElement('div');
    div.className = 'quote-item clickable';
    div.innerHTML = `<div class="text">“${q.text}”</div><div class="author">— ${q.author}</div>`;
    div.addEventListener('click', () => {
      currentQuoteIndex = quotes.indexOf(q);
      displayQuote.textContent = q.text;
      displayAuthor.textContent = `— ${q.author}`;
      randomSection.classList.add('active');
      browseSection.classList.remove('active');
      navRandom.classList.add('active');
      navBrowse.classList.remove('active');
    });
    quotesGrid.appendChild(div);
  });

  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(filteredQuotes.length / quotesPerPage);
  pagination.innerHTML = '';
  if (totalPages <= 1) return;

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
    btn.textContent = i;
    btn.addEventListener('click', () => {
      currentPage = i;
      renderFilteredQuotes();
    });
    pagination.appendChild(btn);
  }
}


// ===================== STATE VARIABLES =====================
let currentQuoteIndex = -1;
let filteredQuotes = [...quotes];
let currentPage = 1;
const quotesPerPage = 12;

// Initial render (hidden until browse is clicked)
renderFilteredQuotes();


// ===================== THEME TOGGLE =====================
// Check saved preference or default
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
  themeIcon.textContent = '🌙';
} else {
  themeIcon.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  if (document.body.classList.contains('light-theme')) {
    themeIcon.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  } else {
    themeIcon.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
});