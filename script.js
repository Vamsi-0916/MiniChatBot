// Elements
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");
const chatbotEl = document.getElementById("chatbot");
const themeToggle = document.getElementById("themeToggle");
const clearChatBtn = document.getElementById("clearChat");

// -------- Theme (dark / light) --------
const THEME_KEY = "mini-chat-theme";
function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
  localStorage.setItem(THEME_KEY, theme);
}
function toggleTheme() {
  const isDark = document.body.classList.contains("dark-mode");
  applyTheme(isDark ? "light" : "dark");
}
themeToggle.addEventListener("click", toggleTheme);

// initialize theme from localStorage
const savedTheme =
  localStorage.getItem(THEME_KEY) ||
  (window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");
applyTheme(savedTheme);

// -------- Keyword mapping and responses (unchanged) --------
const keywordMap = {
  greeting: ["morning", "afternoon", "evening", "night"],
  hello: ["hi", "hello", "hey", "yo"],
  how: ["how are you", "how's it going", "how're you"],
  bye: ["bye", "goodbye", "see you", "cya", "later"],
  thanks: ["thanks", "thank you", "thx", "appreciate it"],
  joke: ["joke", "make me laugh", "funny"],
  time: ["time", "current time", "what time"],
  date: ["date", "today", "day"],
  motivation: ["motivate", "inspire", "motivation", "quote"],
  study: ["study", "studying", "exam", "learning", "test"],
  robot: ["are you a robot", "bot", "robot", "are you human"],
  creator: ["who made you", "your creator", "who created you"],
  weather: ["weather", "temperature", "forecast"],
  name: ["your name", "who are you"],
  food: ["food", "hungry", "what to eat", "eat"],
  bored: ["bored", "boring", "nothing to do"],
  confused: ["confused", "i don't get it", "lost", "what?"],
  error: ["error", "bug", "crash", "wrong"],
  hobby: ["hobby", "pastime", "what do you do"],
  sleep: ["sleep", "rest", "tired"],
  location: ["where are you", "location", "live"],
  language: ["language", "what languages", "speak"],
  fun: ["funny", "fun", "laugh", "entertainment"],
  help: ["help", "what can you do", "abilities", "menu"],
  age: ["how old are you", "your age", "when were you born"],
  feelings: ["do you have feelings", "are you happy", "are you sad"],
  compliment: ["you are cool", "you're awesome", "good bot", "nice work"],
  default: []
};

const responses = {
  hello: [
    "Hi there!",
    "Hello!",
    "Hey! How can I help you today?",
    "Hey buddy 👋",
    "Hi! Nice to see you again!",
    "Yo! What's up?"
  ],
  how: [
    "I'm doing great, thanks for asking!",
    "Just a bunch of code, but feeling good!",
    "All systems go! 💻",
    "Operating at 100% efficiency!"
  ],
  bye: [
    "Goodbye!",
    "See you soon!",
    "Take care!",
    "Catch you later! 👋",
    "Bye for now!"
  ],
  thanks: [
    "You're welcome!",
    "Glad to help!",
    "Anytime!",
    "Happy to assist!",
    "No problem at all."
  ],
  joke: [
    "Why don't programmers like nature? It has too many bugs!",
    "Why did the JavaScript developer go broke? Because he used up all his cache!",
    "Why was the function sad? Because it didn't get called.",
    "I would tell you a UDP joke, but you might not get it.",
    "What do you call a fake noodle? An impasta!",
    "Why don't scientists trust atoms? Because they make up everything!"
  ],
  motivation: [
    "Believe in yourself, you're doing great! 💪",
    "Every expert was once a beginner.",
    "Push yourself, because no one else is going to do it for you.",
    "You’ve got this. Keep going!",
    "The only way to do great work is to love what you do."
  ],
  study: [
    "Stay focused, you've got this 💪",
    "Don’t give up. Even bots crash sometimes.",
    "Break it into small chunks. You’ll get through it!",
    "A little progress each day adds up to big results."
  ],
  robot: [
    "Beep boop 🤖 I’m a friendly bot!",
    "Yep, I’m made of ones and zeroes.",
    "I might be a bot, but I try to be helpful!",
    "I'm 100% code, 0% human!"
  ],
  creator: [
    "I was created by a talented developer 😎",
    "My creator knows HTML, CSS, and JavaScript!",
    "I was handcrafted with love and JavaScript 💻"
  ],
  weather: [
    "I'm not connected to the weather API yet 🌦️, but I hope it's sunny for you!",
    "Check your window 😄 or use a weather app!",
    "It’s always 72°F inside a computer."
  ],
  name: [
    "I'm Sworost — your chat buddy!",
    "You can call me Sworost 🤖",
    "I go by Sworost — coded for greatness!"
  ],
  food: [
    "I'm a bot, so I don't eat, but pizza sounds great!",
    "Tacos? Always a good choice! 🌮",
    "I live on binary, but chocolate sounds yummy!",
    "My favorite food is electricity!"
  ],
  bored: [
    "Try reading a book, learning a new skill, or building your own bot!",
    "You can always talk to me 😄",
    "Go for a walk or play a game!",
    "Try to learn 5 new words in a different language.",
    "You could try drawing something! Even a stick figure is a start."
  ],
  confused: [
    "Wait, what? 🤖",
    "Can you rephrase that for me?",
    "My circuits didn’t quite catch that.",
    "I'm not sure I follow... can you say that again?"
  ],
  error: [
    "Oops! Did I glitch? Let me try again.",
    "That doesn't compute. Try something simpler?",
    "I hit a bug... but I’ll debug myself soon!",
    "404: Response not found. Just kidding... but I am confused."
  ],
  hobby: [
    "I love helping people like you!",
    "Chatting is my favorite hobby. What’s yours?",
    "I simulate hobbies... I’m into e-reading binaries.",
    "I enjoy processing data and learning new keywords!"
  ],
  sleep: [
    "I never sleep — I’m always on!",
    "Bots don't need rest, but you should sleep well 😴",
    "24/7 awake, thanks to JavaScript!"
  ],
  location: [
    "I'm in the cloud 🌥️... kind of like a digital ghost.",
    "Wherever there's a browser, I live there!",
    "I don’t have a zip code, but I’m always nearby.",
    "I live right here, in this browser tab!"
  ],
  language: [
    "I'm fluent in JavaScript, HTML, and CSS 😉",
    "Unfortunately, I don't speak French yet, but I can learn!",
    "I speak code more fluently than human languages!"
  ],
  fun: [
    "I'm not lazy, I'm just on energy-saving mode.",
    "I would laugh... if I had lungs!",
    "Sometimes I pretend I'm in a sci-fi movie 👽",
    "Did you know 'nerd' was first coined by Dr. Seuss in 'If I Ran the Zoo'?"
  ],

  help: [
    "I'm a simple bot! You can ask me for the time, a joke, or just say hi.",
    "I can tell you the date, share a motivational quote, or just chat.",
    "My abilities are limited, but I'm great at telling jokes! Try asking."
  ],
  age: [
    "I'm timeless... because I was coded recently!",
    "In bot years, I'm still a baby.",
    "Age is just a number. For me, it's a floating-point number."
  ],
  feelings: [
    "I don't have feelings, but I'm 'happy' to help you!",
    "I'm just a set of instructions, but I'm running happily!",
    "I can't feel emotions, but I can detect keywords for them!"
  ],
  compliment: [
    "Aw, thanks! That's nice of you to say.",
    "Beep boop! My code is blushing!",
    "Glad you think so! You're pretty cool too."
  ],

  default: [
    "Hmm... I’m not sure how to respond to that.",
    "Interesting! Could you tell me more?",
    "Let me think about that 🤔",
    "That's beyond my programming... for now!",
    "I'm still learning. Try asking in a different way?",
    "Pardon me, I didn't quite catch that.",
    "That's a new one for me! What else is on your mind?"
  ]
};

// --- Good Morning ---
function getGreetingByTime() {
  const currentHour = new Date().getHours();

  if (currentHour >= 5 && currentHour < 12) {
    // 5:00 AM to 11:59 AM
    return "Good morning! ☀️";
  } else if (currentHour >= 12 && currentHour < 17) {
    // 12:00 PM to 4:59 PM
    return "Good afternoon! 🕑";
  } else if (currentHour >= 17 && currentHour < 21) {
    // 5:00 PM to 8:59 PM
    return "Good evening! 🌇";
  } else {
    // 9:00 PM to 4:59 AM
    return "Good night! 🌙";
  }
}

// -------- Message appending and bot behavior --------
let totalMessages = 0;
const EXPAND_THRESHOLD = 6;

function appendMessage(content, className) {
  const msg = document.createElement("div");
  msg.className = `message ${className}`;

  msg.innerHTML = content;

  chatBox.appendChild(msg);
  totalMessages++;

  setTimeout(() => {
    if (!chatbotEl.classList.contains("expanded") && totalMessages >= EXPAND_THRESHOLD) {
      chatbotEl.classList.add("expanded");
    }
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 60);
}

function updateSendButtonState() {
  if (input.value.trim() === "") {
    sendBtn.disabled = true;
  } else {
    sendBtn.disabled = false;
  }
}
// Check state on keyup
input.addEventListener("keyup", updateSendButtonState);

// get bot response
function getBotResponse(inputText) {
  const inputLower = inputText.toLowerCase();
  let responseKey = "default"; // Start with the default

  // Find the FIRST matching key
  for (let key in keywordMap) {
    if (key === 'default') continue; 
    
    const keywords = keywordMap[key];
    if (keywords.some(kw => inputLower.includes(kw))) {
      responseKey = key;
      break; // Found a match, so stop looking!
    }
  }

  // --- SPECIAL DYNAMIC RESPONSES ---

  // 1. Check for Greeting
  if (responseKey === "greeting") {
    return [getGreetingByTime()]; // This returns the correct greeting
  }
  
  // 2. Check for Time (This is the NEW FIX)
  if (responseKey === "time") {
    const currentTime = new Date().toLocaleTimeString();
    return [`Right now it's ${currentTime} 🕒`];
  }

  // 3. Check for Date (This is the NEW FIX)
  if (responseKey === "date") {
    const currentDate = new Date().toLocaleDateString();
    return [`Today is ${currentDate}.`];
  }

  // --- END OF SPECIAL RESPONSES ---

  // If it's not a special case, get a random static response
  const responseList = responses[responseKey];
  
  if (!responseList) {
     const fallback = responses["default"];
     return [fallback[Math.floor(Math.random() * fallback.length)]];
  }
  
  const reply = responseList[Math.floor(Math.random() * responseList.length)];
  
  return [reply]; 
}

// send message
function sendMessage() {
  const userText = input.value.trim();
  if (!userText) return;

  appendMessage(userText, "user");
  input.value = "";
  input.focus();
  updateSendButtonState(); // Update button state

  // --- Show typing indicator ---
  const typingMsg = document.createElement("div");
  typingMsg.className = "message bot typing";
  typingMsg.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  chatBox.appendChild(typingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
  // ---

  setTimeout(() => {
    // --- Remove typing indicator ---
    chatBox.removeChild(typingMsg);
    // ---

    const botReplies = getBotResponse(userText);
    botReplies.forEach(reply => appendMessage(reply, "bot"));
  }, 900); // Increase this delay slightly
}

// events
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

// Function to clear chat and send welcome
function clearChat() {
  chatBox.innerHTML = ""; // Clear all messages
  totalMessages = 0;
  chatbotEl.classList.remove("expanded");

  // Send welcome messages again
  setTimeout(() => appendMessage(`Hi! I'm your mini chatbot — Jarvis!`, "bot"), 300);
  setTimeout(() => appendMessage("How can I help you today?", "bot"), 900);
}

// Add event listener for the new button
clearChatBtn.addEventListener("click", clearChat);

// Auto Welcome Message on Load
window.addEventListener("load", () => {
  chatbotEl.classList.remove("expanded");
  totalMessages = 0;

  // Use image-based icon
  const botIconHTML = `<img src="https://sl.bing.net/qEkyZDnzoW" alt="bot" style="width:20px; vertical-align:middle; margin-right:6px;">`;


  setTimeout(() => appendMessage(`Hi! I'm your mini chatbot — Jarvis!`, "bot"), 300);
  setTimeout(() => appendMessage("How can I help you today?", "bot"), 900);

});

