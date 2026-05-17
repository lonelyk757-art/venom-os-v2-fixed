# VENOM OS - AI Assistant

Welcome to **VENOM OS**, a sleek, high-performance AI assistant web application featuring the **Symbiote Dark** theme.

## 🚀 Features
- **Symbiote Dark Theme:** Minimalist, high-contrast dark mode with liquid-like animations.
- **Login Page:** Secure access portal with themed input fields.
- **AI Integration:** Powered by **Groq (Llama 3)** and ready for **Gemini** integration.
- **Dynamic Chat Interface:** Real-time messaging with bot and user bubbles.
- **Chat History:** Sidebar to track and switch between recent conversations.

## 📁 File Structure
- `index.html`: The entry point (Login Page).
- `style.css`: Styles for the login page.
- `script.js`: Logic for the login page.
- `main.html`: The main AI chat interface.
- `main.css`: Styles for the chat interface.
- `main.js`: Core logic for AI integration and chat management.

## 🛠️ Setup Instructions
1.  **Extract the files** into a single folder.
2.  **Open `index.html`** in any modern web browser.
3.  **Login Credentials:**
    - **Username:** `venom`
    - **Password:** `os`
4.  **AI API Keys:**
    - The keys you provided are already embedded in `main.js`. 
    - To change them, open `main.js` and update the `GROQ_API_KEY` and `GEMINI_API_KEY` variables.

## ⚠️ Important Note on API Security
For production use, it is highly recommended to move API calls to a backend server (like Node.js or Python) to protect your API keys. Client-side API calls expose your keys to anyone who inspects the source code.

---
*Created by Manus AI for VENOM OS.*
