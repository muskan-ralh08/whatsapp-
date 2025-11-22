const chats = [
  {
    id: 1,
    name: "Design Team",
    initials: "DT",
    status: "last seen today at 09:41",
    lastMessage: "Can we ship the new icons today?",
    time: "09:45",
    messages: [
      {
        from: "them",
        text: "Morning! Ready for standup?",
        time: "09:15",
      },
      {
        from: "me",
        text: "Yes, joining now.",
        time: "09:18",
      },
      {
        from: "them",
        text: "Can we ship the new icons today?",
        time: "09:45",
      },
    ],
  },
  {
    id: 2,
    name: "Sam Carter",
    initials: "SC",
    status: "online",
    lastMessage: "Sounds good, thanks!",
    time: "08:02",
    messages: [
      {
        from: "me",
        text: "Flight booked for 6PM tomorrow.",
        time: "07:48",
      },
      {
        from: "them",
        text: "Perfect. Do you mind sharing the booking code?",
        time: "07:53",
      },
      {
        from: "me",
        text: "GUID-7391",
        time: "07:55",
      },
      {
        from: "them",
        text: "Sounds good, thanks!",
        time: "08:02",
      },
    ],
  },
  {
    id: 3,
    name: "Family",
    initials: "F",
    status: "typing...",
    lastMessage: "Who's in charge of dessert tonight?",
    time: "Yesterday",
    messages: [
      {
        from: "them",
        text: "Who's in charge of dessert tonight?",
        time: "22:13",
      },
      {
        from: "me",
        text: "I can bake something!",
        time: "22:14",
      },
    ],
  },
];

const chatListEl = document.getElementById("chat-list");
const chatBodyEl = document.getElementById("chat-body");
const chatHeaderEl = document.getElementById("chat-header");
const searchInput = document.getElementById("chat-search");
const messageInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");

let activeChatId = null;

const createChatPreview = (chat) => {
  const wrapper = document.createElement("article");
  wrapper.className = "chat-preview";
  wrapper.dataset.id = chat.id;

  wrapper.innerHTML = `
    <div class="avatar">${chat.initials}</div>
    <div>
      <p class="chat-preview__name">${chat.name}</p>
      <p class="chat-preview__message">${chat.lastMessage}</p>
    </div>
    <div class="chat-preview__meta">${chat.time}</div>
  `;

  wrapper.addEventListener("click", () => selectChat(chat.id));
  return wrapper;
};

const renderChatList = (filterText = "") => {
  const normalized = filterText.toLowerCase();
  chatListEl.innerHTML = "";

  chats
    .filter((chat) => chat.name.toLowerCase().includes(normalized))
    .forEach((chat) => {
      const preview = createChatPreview(chat);
      if (chat.id === activeChatId) {
        preview.classList.add("active");
      }
      chatListEl.appendChild(preview);
    });
};

const renderMessages = (messages) => {
  chatBodyEl.innerHTML = "";

  messages.forEach((message) => {
    const bubble = document.createElement("div");
    bubble.className = `message ${message.from === "me" ? "sent" : ""}`;

    bubble.innerHTML = `
      <p class="message__text">${message.text}</p>
      <p class="message__meta">${message.time}</p>
    `;

    chatBodyEl.appendChild(bubble);
  });

  chatBodyEl.scrollTop = chatBodyEl.scrollHeight;
};

const selectChat = (chatId) => {
  const chat = chats.find((c) => c.id === chatId);
  if (!chat) return;

  activeChatId = chatId;
  renderChatList(searchInput.value);
  renderMessages(chat.messages);

  const avatar = chatHeaderEl.querySelector(".avatar");
  const name = chatHeaderEl.querySelector(".chat__name");
  const status = chatHeaderEl.querySelector(".chat__status");

  avatar.textContent = chat.initials;
  name.textContent = chat.name;
  status.textContent = chat.status;

  messageInput.disabled = false;
  sendButton.disabled = false;
  messageInput.focus();
};

const sendMessage = () => {
  const text = messageInput.value.trim();
  if (!text || activeChatId === null) return;

  const chat = chats.find((c) => c.id === activeChatId);
  if (!chat) return;

  const timestamp = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const message = {
    from: "me",
    text,
    time: timestamp,
  };

  chat.messages.push(message);
  chat.lastMessage = text;
  chat.time = timestamp;

  messageInput.value = "";
  renderMessages(chat.messages);
  renderChatList(searchInput.value);
};

searchInput.addEventListener("input", (event) => {
  renderChatList(event.target.value);
});

messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

sendButton.addEventListener("click", sendMessage);

renderChatList();

