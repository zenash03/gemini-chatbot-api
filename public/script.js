document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const userInput = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userMessage = userInput.value.trim();
    if (!userMessage) {
      return;
    }

    // Add user message to chat box
    appendMessage("user", userMessage);
    userInput.value = "";

    // Show temporary "Thinking..." message
    const thinkingMessage = appendMessage("bot", "Thinking...");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: userMessage }],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response from server.");
      }

      const data = await response.json();

      if (data.result) {
        // Replace "Thinking..." with the actual response
        thinkingMessage.textContent = data.result;
      } else {
        throw new Error("Sorry, no responses received..");
      }
    } catch (error) {
      console.error("Error:", error);
      // Update the "Thinking..." message with an error
      thinkingMessage.textContent =
        error.message || "Failed to get response from server.";
      thinkingMessage.classList.add("error");
    }
  });

  function appendMessage(role, content) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", `${role}-message`);
    messageElement.textContent = content;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Scroll to the bottom
    return messageElement;
  }
});
