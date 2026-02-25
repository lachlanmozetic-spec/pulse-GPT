const newChatBtn = document.getElementById("new-chat-btn");
const chatList = document.getElementById("chat-list");
const messages = document.getElementById("messages");
const welcomeScreen = document.getElementById("welcome-screen");
const chatContainer = document.getElementById("chat-container");

const sendBtn = document.getElementById("send-btn");
const input = document.getElementById("message-input");

const menuBtn = document.getElementById("menu-btn");
const dropdown = document.getElementById("dropdown-menu");
const darkToggle = document.getElementById("dark-toggle");
const clearChats = document.getElementById("clear-chats");

let chats = {};
let currentChatId = null;

/* Create New Chat */

newChatBtn.addEventListener("click", () => {
  const id = "chat-" + Date.now();
  chats[id] = [];
  currentChatId = id;

  renderChatList();
  openChat(id);
});

/* Render Sidebar Chats */

function renderChatList() {
  chatList.innerHTML = "";

  Object.keys(chats).forEach(id => {
    const div = document.createElement("div");
    div.className = "chat-item" + (id === currentChatId ? " active" : "");
    div.textContent = "Chat " + Object.keys(chats).indexOf(id);
    div.onclick = () => openChat(id);
    chatList.appendChild(div);
  });
}

/* Open Chat */

function openChat(id) {
  currentChatId = id;
  welcomeScreen.classList.add("hidden");
  chatContainer.classList.remove("hidden");

  messages.innerHTML = "";
  chats[id].forEach(msg => {
    addMessage(msg.text, msg.sender, false);
  });

  renderChatList();
}

/* Send Message */

async function sendMessage() {
  const text = input.value.trim();
  if (!text || !currentChatId) return;

  input.value = "";
  addMessage(text, "user");

  chats[currentChatId].push({ text, sender: "user" });

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: text })
  });

  const data = await res.json();

  addMessage(data.reply, "bot");
  chats[currentChatId].push({ text: data.reply, sender: "bot" });
}

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});

/* Add Message */

function addMessage(text, sender, save = true) {
  const div = document.createElement("div");
  div.className = sender === "user" ? "user-message" : "bot-message";
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

/* Dropdown */

menuBtn.onclick = () => {
  dropdown.classList.toggle("hidden");
};

darkToggle.onclick = () => {
  document.body.classList.toggle("dark");
};

clearChats.onclick = () => {
  chats = {};
  currentChatId = null;
  chatList.innerHTML = "";
  messages.innerHTML = "";
  chatContainer.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
};