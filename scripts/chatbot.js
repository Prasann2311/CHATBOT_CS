// Chatbot functionality
document.addEventListener("DOMContentLoaded", function () {
  const chatBubble = document.getElementById("chatbot-bubble");
  const chatWindow = document.getElementById("chatbot-window");
  const chatContent = document.getElementById("chat-content");
  const chatInput = document.getElementById("chat-input");
  const sendBtn = document.getElementById("send-btn");

  // Toggle chat window
  chatBubble.addEventListener("click", function () {
    chatWindow.style.display =
      chatWindow.style.display === "flex" ? "none" : "flex";
  });

  // Send message function
  function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, "user");
    chatInput.value = "";

    // Simulate typing with a delay
    setTimeout(() => {
      const response = window.matcher.findMatch(message);
      addMessage(response, "bot");

      // Update stats in testing interface
      if (typeof updateStats === "function") {
        updateStats();
      }
    }, 1000);
  }

  // Add message to chat
  function addMessage(text, sender) {
    const messageElement = document.createElement("p");
    messageElement.textContent = text;
    chatContent.appendChild(messageElement);
    chatContent.scrollTop = chatContent.scrollHeight;
  }

  // Event listeners
  sendBtn.addEventListener("click", sendMessage);

  chatInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });

  // Initialize with welcome message
  addMessage(
    "Hi! I'm your cybersecurity assistant. How can I help you today?",
    "bot"
  );
});
