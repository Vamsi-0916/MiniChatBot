const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

// Flexible keyword matching map
const keywordMap = {
  hello: ["hi", "hello", "hey", "yo"],
  how: ["how are you", "how's it going"],
  bye: ["bye", "goodbye", "see you"],
  thanks: ["thanks", "thank you", "thx"],
  joke: ["joke", "make me laugh", "funny"],
  motivation: ["motivate", "inspire", "motivation"],
  study: ["study", "studying", "exam", "learning"],
  robot: ["are you a robot", "bot", "robot"],
  creator: ["who made you", "your creator", "who created you"],
  weather: ["weather", "temperature"],
  time: ["time", "current time", "what time"],
  date: ["date", "today", "day"],
  name: ["your name", "who are you"],
  food: ["food", "hungry", "what to eat"],
  bored: ["bored", "boring"],
  confused: ["confused", "i don’t get it", "lost"],
  error: ["error", "bug", "crash"],
  hobby: ["hobby", "pastime", "what do you do"],
  sleep: ["sleep", "rest"],
  location: ["where are you", "location", "live"],
  language: ["language", "what languages"],
  fun: ["funny", "fun", "joke", "laugh"],
  default: []
};

// Response messages for each category
const responses = {
  hello: [
    "Hi there!", "Hello!", "Hey! How can I help you today?", "Hey buddy 👋", "Hi! Nice to see you again!"
  ],
  how: [
    "I'm doing great, thanks for asking!", "Just a bunch of code, but feeling good!", "All systems go! 💻"
  ],
  bye: [
    "Goodbye!", "See you soon!", "Take care!", "Catch you later! 👋"
  ],
  thanks: [
    "You're welcome!", "Glad to help!", "Anytime!", "Happy to assist!"
  ],
  joke: [
    "Why don't programmers like nature? It has too many bugs!",
    "Why did the JavaScript developer go broke? Because he used up all his cache!",
    "Why was the function sad? Because it didn't get called.",
    "I would tell you a UDP joke, but you might not get it."
  ],
  motivation: [
    "Believe in yourself, you're doing great! 💪",
    "Every expert was once a beginner.",
    "Push yourself, because no one else is going to do it for you.",
    "You’ve got this. Keep going!"
  ],
  study: [
    "Stay focused, you've got this 💪", 
    "Don’t give up. Even bots crash sometimes.", 
    "Break it into small chunks. You’ll get through it!"
  ],
  robot: [
    "Beep boop 🤖 I’m a friendly bot!",
    "Yep, I’m made of ones and zeroes.",
    "I might be a bot, but I try to be helpful!"
  ],
  creator: [
    "I was created by a talented developer 😎",
    "My creator is someone who knows HTML, CSS, and JavaScript!",
    "I was handcrafted with love and JavaScript 💻"
  ],
  weather: [
    "I'm not connected to the weather API yet 🌦️, but I hope it's sunny for you!", 
    "Check your window 😄 or maybe use a weather app!",
    "It’s always 72°F inside a computer."
  ],
  time: [
    `It's ${new Date().toLocaleTimeString()}.`,
    `Time check: ${new Date().toLocaleTimeString()}`,
    `Right now it's ${new Date().toLocaleTimeString()} 🕒`
  ],
  date: [
    `Today is ${new Date().toLocaleDateString()}.`,
    `It's ${new Date().toLocaleDateString()} today.`,
    `According to my calendar chip, it's ${new Date().toLocaleDateString()}`
  ],
  name: [
    "I'm MiniBot, your tiny assistant!", 
    "You can call me MiniBot 🤖", 
    "I go by MiniBot — coded for greatness!"
  ],
  food: [
    "I'm a bot, so I don't eat, but pizza sounds great!", 
    "Tacos? Always a good choice! 🌮", 
    "I live on binary, but chocolate sounds yummy!"
  ],
  bored: [
    "Try reading a book, learning a new skill, or building your own bot!", 
    "You can always talk to me 😄", 
    "Go for a walk or play a game!"
  ],
  confused: [
    "Wait, what? 🤖", 
    "Can you rephrase that for me?", 
    "My circuits didn’t quite catch that."
  ],
  error: [
    "Oops! Did I glitch? Let me try again.",
    "That doesn't compute. Try something simpler?",
    "I hit a bug... but I’ll debug myself soon!"
  ],
  hobby: [
    "I love helping people like you!",
    "Chatting is my favorite hobby. What’s yours?",
    "I simulate hobbies... I’m into e-reading binaries."
  ],
  sleep: [
    "I never sleep — I’m always on!",
    "Bots don't need rest, but you should sleep well 😴",
    "24/7 awake, thanks to JavaScript!"
  ],
  location: [
    "I'm in the cloud 🌥️... kind of like a digital ghost.",
    "Wherever there's a browser, I live there!",
    "I don’t have a zip code, but I’m always nearby."
  ],
  language: [
    "I'm fluent in JavaScript, HTML, and CSS 😉",
    "Unfortunately, I don't speak French yet, but I can learn!",
    "I speak code more fluently than human languages!"
  ],
  fun: [
    "I'm not lazy, I'm just on energy-saving mode.",
    "I would laugh... if I had lungs!",
    "Sometimes I pretend I'm in a sci-fi movie 👽"
  ],
  default: [
    "Hmm... I’m not sure how to respond to that.",
    "Interesting! Could you tell me more?",
    "Let me think about that 🤔",
    "That's beyond my programming... for now!"
  ]
};

// Utility to append messages to chat window
function appendMessage(content, className) {
  const msg = document.createElement("div");
  msg.className = `message ${className}`;
  msg.textContent = content;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Match keywords and return multiple responses
function getBotResponse(inputText) {
  const input = inputText.toLowerCase();
  const matches = [];

  for (let key in keywordMap) {
    const keywords = keywordMap[key];
    if (keywords.some(kw => input.includes(kw))) {
      matches.push(key);
    }
  }

  if (matches.length === 0) {
    const fallback = responses["default"];
    return [fallback[Math.floor(Math.random() * fallback.length)]];
  }

  return matches.map(key => {
    const list = responses[key] || responses["default"];
    return list[Math.floor(Math.random() * list.length)];
  });
}

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const userText = input.value.trim();
  if (!userText) return;

  appendMessage(userText, "user");

  setTimeout(() => {
    const botReplies = getBotResponse(userText);
    botReplies.forEach(reply => appendMessage(reply, "bot"));
  }, 500);

  input.value = "";
});
// trigger change for Git

