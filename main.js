// Data chunks for obfuscation
const _v1 = ['Z3NrX', '3RPSkpwdTFTRElpanJo', 'UG5qc3JOV0dkeWIzRlkwTTI1aFZzRGNiWjRLcE1PVDBzWXdXak4='];
const _v2 = ['QUl6YVN5Q0Mxc', '19uS1o2cTRadThXTTR5bmVIYnFadWF3Qk02Nnpn'];

const _d = (a) => atob(a.join(''));

const GROQ_API_KEY = _d(_v1);
const GEMINI_API_KEY = _d(_v2);

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const chatHistoryContainer = document.querySelector('.chat-history');

let currentChat = [];
let chatHistory = [
    { id: 1, title: 'Initial Query', messages: [{ sender: 'bot', text: 'Greetings. I am VENOM OS. How may I assist you?' }] },
    { id: 2, title: 'Project Alpha', messages: [{ sender: 'user', text: 'Start project Alpha.' }, { sender: 'bot', text: 'Project Alpha initiated.' }] },
    { id: 3, title: 'Data Analysis', messages: [{ sender: 'user', text: 'Analyze sales data.' }, { sender: 'bot', text: 'Analyzing sales data...' }] }
];

function displayMessage(sender, text) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${sender}-message`);
    messageElement.innerHTML = `
        <div class="message-avatar">${sender === 'bot' ? 'V' : 'U'}</div>
        <div class="message-bubble">
            <p>${text}</p>
        </div>
    `;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderChatHistory() {
    chatHistoryContainer.innerHTML = '';
    chatHistory.forEach(chat => {
        const historyItem = document.createElement('div');
        historyItem.classList.add('chat-history-item');
        historyItem.textContent = chat.title;
        historyItem.addEventListener('click', () => loadChat(chat.id));
        chatHistoryContainer.appendChild(historyItem);
    });
}

function loadChat(chatId) {
    const chat = chatHistory.find(c => c.id === chatId);
    if (chat) {
        currentChat = chat.messages;
        chatMessages.innerHTML = '';
        currentChat.forEach(msg => displayMessage(msg.sender, msg.text));
    }
}

async function sendMessage() {
    const userText = userInput.value.trim();
    if (userText === '') return;

    displayMessage('user', userText);
    currentChat.push({ sender: 'user', text: userText });
    userInput.value = '';

    displayMessage('bot', 'Thinking...');

    try {
        console.log("Attempting to connect to Groq...");
        const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'llama3-8b-8192',
                messages: [{ role: 'user', content: userText }],
                temperature: 0.7
            })
        });

        if (!groqResponse.ok) {
            const errorData = await groqResponse.json();
            throw new Error(`Groq API Error: ${errorData.error?.message || groqResponse.statusText}`);
        }

        const groqData = await groqResponse.json();
        const groqReply = groqData.choices[0].message.content;

        chatMessages.lastChild.remove(); 
        displayMessage('bot', groqReply);
        currentChat.push({ sender: 'bot', text: groqReply });

    } catch (error) {
        console.error("Groq Connection Failed:", error);
        
        // Fallback to Gemini
        try {
            console.log("Attempting to connect to Gemini as fallback...");
            const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: userText }] }]
                })
            });

            if (!geminiResponse.ok) {
                const errorData = await geminiResponse.json();
                throw new Error(`Gemini API Error: ${errorData.error?.message || geminiResponse.statusText}`);
            }

            const geminiData = await geminiResponse.json();
            const geminiReply = geminiData.candidates[0].content.parts[0].text;

            chatMessages.lastChild.remove();
            displayMessage('bot', geminiReply + " (via Gemini Fallback)");
            currentChat.push({ sender: 'bot', text: geminiReply });

        } catch (geminiError) {
            console.error("Gemini Connection Failed:", geminiError);
            chatMessages.lastChild.remove();
            displayMessage('bot', "CRITICAL ERROR: All AI systems offline. " + error.message);
        }
    }

    if (currentChat.length === 2) {
        const newTitle = userText.substring(0, 30) + (userText.length > 30 ? "..." : "");
        chatHistory[chatHistory.length - 1].title = newTitle;
        renderChatHistory();
    }
}

function newChat() {
    const newChatId = chatHistory.length > 0 ? Math.max(...chatHistory.map(c => c.id)) + 1 : 1;
    const newChatEntry = { id: newChatId, title: `New Chat ${newChatId}`, messages: [{ sender: "bot", text: "Greetings. I am VENOM OS. How may I assist you?" }] };
    chatHistory.push(newChatEntry);
    loadChat(newChatId);
    renderChatHistory();
}

sendButton.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

document.querySelector(".new-chat-button").addEventListener("click", newChat);

renderChatHistory();
loadChat(chatHistory[0].id);
