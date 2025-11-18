# Google Docs AI Chatbot (Apps Script + Gemini)
A simple but powerful AI Agent built with **Google Apps Script** and **Google Gemini**.  

This web app allows you to:

- Select any Google Doc (by URL or ID)  
- Store it as your active knowledge source  
- Ask questions and receive answers **only** based on the document’s content  
- Easily switch documents anytime  
- Interact through a clean, modern web-based chatbot UI

Perfect for:
- Knowledge bases  
- Course content Q&A  
- SOP readers  
- Personal notes search  
- Employee onboarding documents  
- Training guides  
- Policy reference bots  

---

## 🚀 Live Demo (Replace This)
If you deployed this using Apps Script:

```text
https://script.google.com/macros/s/xyz123/exec
```

---

## ✨ Features

### 🔸 Document Selection
Paste any Google Doc URL or ID → the system extracts and validates the document.

### 🔸 Per-User Storage
Uses `UserProperties` so each user can have their own active document.

### 🔸 Gemini-Powered Chat
The agent answers questions defined by the contents of the selected document only.

### 🔸 Clean Web UI
A chat interface with:
- Scrollable message window  
- User & bot message formatting  
- Real-time loading indicators  
- Error handling  

### 🔸 Safe Response Control
If the AI doesn’t find the answer in the document, it responds:

```text
I don't see that in the document.
```

---

## 📁 Source Files

This repository contains three main project files:

| File | Description |
|------|-------------|
| **Code.gs** | Server-side Apps Script: doc selection, Gemini calls, chat logic |
| **Index.html** | UI + browser logic (styled chat interface) |
| **appsscript.json** | Manifest file required for Apps Script projects |

---

## 🔧 Requirements

- Google Account  
- Access to Google Drive + Docs  
- Google AI Studio API Key  
- Apps Script permissions (Drive + external API access)

---

## 🧪 Setup Instructions

### 1. Create a New Apps Script Project
- Visit: https://script.google.com  
- Click **New Project**

### 2. Add Your Files
Replace the default `Code.gs` and add:

```text
Code.gs
Index.html
appsscript.json
```

### 3. Add Your Gemini API Key
- In Apps Script → **Project Settings**  
- Under *Script Properties*, add:

| Key | Value |
|-----|-------|
| `GEMINI_API_KEY` | your API key |

### 4. Deploy the Web App
- **Deploy → New Deployment → Web app**  
- Set **Who has access** to “Anyone with the link”  
- Copy the deployment URL  

---

## 💻 Using the Chatbot

### Step 1: Choose Your Document
Paste a Google Doc URL or ID into the field, e.g.:

```text
1EJceqPB1bfkS1aaF-tFJE12E3hXP-ya2IJ3YrDx9lV8
```

Click **Set Document**.

### Step 2: Ask Questions
Example questions:

- “What is this document about?”  
- “Summarize the main points.”  
- “List the key features.”  
- “What problem does this product solve?”

### Step 3: Swap Documents Anytime
Just paste a new ID and click **Set Document** again.

---

## 📌 How It Works (Short Explanation)

1. The user chooses a Google Doc.  
2. Apps Script stores the doc ID in their `UserProperties`.  
3. When they ask a question:
   - The script reads the doc text (up to 60k characters)
   - Builds a prompt telling Gemini to ONLY use that document
   - Sends the request to the Gemini REST API
4. The response is returned to the webpage UI.

---

## 🧩 Extending the Project

### 🔹 Add RAG (retrieval: paragraph filtering)  
Only send relevant paragraphs to Gemini.

### 🔹 Add Drive Picker  
Let users browse Drive instead of pasting IDs.

### 🔹 Add chat history storage  
Store conversation logs in Sheets.

### 🔹 Add multiple document support  
Switch between docs using a dropdown.

---

## 🖼️ Screenshots (Add Your Own)

```text
/screenshots/chat-ui.png
/screenshots/set-doc.png
```

---

## 📄 License
MIT License.  
Free to use, modify, and share.
