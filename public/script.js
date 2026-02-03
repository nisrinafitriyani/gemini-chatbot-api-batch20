document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  let conversation = [];

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userMessage = userInput.value.trim();
    if (!userMessage) {
      return;
    }

    // Add user's message to the UI
    addMessageToChatBox('user', userMessage);
    conversation.push({ role: 'user', text: userMessage });
    userInput.value = '';

    // Show a "Thinking..." message
    const thinkingMessageElement = addMessageToChatBox('bot', 'Thinking...');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conversation }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server.');
      }

      const data = await response.json();

      if (data && data.result) {
        // Replace "Thinking..." with the AI's actual response, now formatted
        thinkingMessageElement.innerHTML = formatBotResponse(data.result);
        // Add AI response to conversation history
        conversation.push({ role: 'model', text: data.result });
      } else {
        thinkingMessageElement.innerText = 'Sorry, no response received.';
      }
    } catch (error) {
      console.error('Error fetching chat response:', error);
      thinkingMessageElement.innerText = 'Failed to get response from server.';
    }
  });

  function addMessageToChatBox(sender, message) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('message-wrapper', sender);

    const avatar = document.createElement('div');
    avatar.classList.add('avatar');
    avatar.innerText = sender === 'user' ? 'You' : 'Bot';

    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message', `${sender}-message`);

    if (sender === 'bot') {
      messageElement.innerHTML = formatBotResponse(message);
    } else {
      messageElement.innerText = message; // Use innerText for user messages
    }
    
    if (sender === 'user') {
        wrapper.appendChild(messageElement);
        wrapper.appendChild(avatar);
    } else {
        wrapper.appendChild(avatar);
        wrapper.appendChild(messageElement);
    }

    chatBox.appendChild(wrapper);
    chatBox.scrollTop = chatBox.scrollHeight;
    
    // Return the element that contains the message text
    return messageElement;
  }

  function formatBotResponse(text) {
  return marked.parse(text);
}
});