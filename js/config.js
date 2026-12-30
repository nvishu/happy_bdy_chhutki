/* ===== SETTINGS: edit your text, password, wishes and letter here ===== */
/* =========================================================
   EDIT YOUR SURPRISE HERE
   Change any text below. Keep the quotes " " and commas.
   Photos: photos/pic1.jpg ... photos/pic12.jpg
   Songs:  songs/song1.mp3 ... songs/song11.mp3 (one per page)
   ========================================================= */
window.CONFIG = {
  name: "Chhutki",
  from: "Nishant",

  /* Password: capitals, spaces and emojis are ignored,
     so "Chhutki", "CHHUTKI " or "chhutki💖" all work. */
  password: "chhutki",
  alsoAccept: ["chutki", "chhotki", "chotki"],   // other spellings that also open the site
  hint: "It's what I always call you 😉",          // shown after 2 wrong tries

  wishes: [
    "May your laugh stay loud and same always 🌸",
    "May your dreams come true for everything you planned ✨",
    "May there always you get what you want in life  🍰",
    "May this year be love, gentle and bright 💖",
    "May this year you complete a successful dream trip 💖",
    "May this year you find someone 💖"
  ],

  /* [title, text] */
  memories: [
    ["The day you arrived in my life", "I’ll always be thankful that I got my Chhutki."],
    ["Our silliest fight", "The day when I showed the real you."],
    ["A day I felt proud", "When I saw you proudly sharing your opinions and taking a stand for everyone."],
    ["Today", "Another year of you, but for me still the same chhutki."]
  ],

  reasons: [
    "You make the office lively",
    "You know my best and worst inside stories",
    "Once you make up your mind, you never give up.",
    "You share your food, your time, and sometimes even your emotions(thoda sa).",
    "Your heart is as kind and pure as the mountains.",
    "You’re not just my Chhutki anymore—you’re everyone’s Chhutki."
  ],

  /* [question, [answers], index of the right answer (0 = first)] */
  quiz: [
    ["Who is the favourite today?", ["Debolina", "Nishant", "Sayan"], 0],
    ["What do you deserve today?", ["Music", "A treat", "Winter trekking"], 0],
    ["Who is always on your side?", ["Your brother", "Your alarm", "Your charger"], 0],
    ["Who gets the biggest piece of food?", ["You, politely", "Your brother, proudly", "Nobody, we are fair"], 0],
    ["What happens when you enter “the zone”?", ["You take a nap", "You order snacks", "World off, problem solved"], 2],
    ["How loud is your laugh in the office?", ["Library quiet", "Heard one floors away", "What laugh?"], 1],
    ["What is your brother’s best talent?", ["Teasing you with full dedication", "Losing arguments quietly", "Sharing the last bite"], 0],
    ["How many complaints are allowed on a winter trek?", ["Zero", "A few, with drama", "One per step"], 1],
    ["Will you always be Chhutki?", ["Only till next year", "I want to appeal", "Yes, forever, no refunds"], 2]
  ],

  wheel: ["Ice cream", "Movie", "Shopping", "Pizza", "Winter trekking", "Your wish"],

  gifts: ["One papri chat treat", "One movie of your choice", "One argument you win"],

  secret: "You are the best gift for me 💗",

  letter: "Happy birthday, Chhutki! 🎂\n\nAnother year older, and still the same little chhutki to me. That rule is permanent, sorry, no appeals allowed. 😌\n\nYou can annoy me like nobody else, and I would not change a thing. Okay… maybe the volume of your laugh in the office. Actually no, not even that. The office would be far too quiet without you.\n\nThank you for laughing at my best jokes, and for pretending to laugh at my worst ones. (I know. I have always known. 😏)\n\nThank you for sharing your food, your time and sometimes your emotions, and for the dramatic face every time I take the biggest piece. Some things in life are worth it. 🍕\n\nI have watched you go into “the zone” on a new problem, headphones on, world off, and come out winning. I don't say it enough, but I am really proud of you.\n\nThis year I wish you a trip that finally goes exactly as planned, a winter trek with zero complaints (okay, a few complaints), dreams that keep saying yes, and someone who truly deserves you… who will first need my approval, of course. The interview will be tough. 😎\n\nWherever life takes you, remember: you have a brother who is always on your side. Even when you are wrong. Especially when you are wrong. 😄\n\nStay crazy, stay kind, and stay my chhutki forever. 💖\n\nWith all my love (and zero refunds on the teasing),",

  /* Optional settings */
  heroPhoto: "photos/pic1.jpg",    // big photo on the home page
  matchPhoto: "photos/pic10.jpg",  // memory match card cover and prize
  balloons: { phone: 12, tablet: 18, desktop: 25 },  // balloons on screen
  candles: 5,      // number of candles on the cake
  photoCount: 100   // how many photos to look for (pic1.jpg ... picN.jpg)
};
