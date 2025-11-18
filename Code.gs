/**
 * Simple AI Agent for a Selected Google Doc using Gemini.
 */

const GEMINI_MODEL_ID = 'gemini-2.5-flash';
const MAX_DOC_CHARS = 60000;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Doc Chatbot (Gemini)')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getGeminiApiKey_() {
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('GEMINI_API_KEY');
  if (!key) throw new Error('GEMINI_API_KEY is not set.');
  return key;
}

function extractDocId_(input) {
  if (!input) throw new Error('No document value provided.');
  const trimmed = input.trim();
  const match = trimmed.match(/[-\w]{25,}/);
  return (match && match[0]) || trimmed;
}

function setActiveDoc(docInput) {
  const docId = extractDocId_(docInput);
  let file;

  try {
    file = DriveApp.getFileById(docId);
  } catch (e) {
    throw new Error('Invalid document ID.');
  }

  if (file.getMimeType() !== MimeType.GOOGLE_DOCS) {
    throw new Error('Not a Google Doc.');
  }

  const userProps = PropertiesService.getUserProperties();
  userProps.setProperty('ACTIVE_DOC_ID', docId);

  const doc = DocumentApp.openById(docId);
  return { id: docId, title: doc.getName(), url: doc.getUrl() };
}

function getActiveDocInfo() {
  const userProps = PropertiesService.getUserProperties();
  const docId = userProps.getProperty('ACTIVE_DOC_ID');
  if (!docId) return null;

  try {
    const doc = DocumentApp.openById(docId);
    return { id: docId, title: doc.getName(), url: doc.getUrl() };
  } catch (e) {
    userProps.deleteProperty('ACTIVE_DOC_ID');
    return null;
  }
}

function chatWithDoc(userMessage) {
  if (!userMessage || !userMessage.trim()) {
    throw new Error('Enter a question.');
  }

  const userProps = PropertiesService.getUserProperties();
  const docId = userProps.getProperty('ACTIVE_DOC_ID');
  if (!docId) throw new Error('No active document set.');

  const doc = DocumentApp.openById(docId);
  let docText = doc.getBody().getText() || '';
  if (!docText) throw new Error('Document is empty.');

  if (docText.length > MAX_DOC_CHARS) {
    docText = docText.slice(0, MAX_DOC_CHARS);
  }

  const apiKey = getGeminiApiKey_();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL_ID}:generateContent`;

  const systemInstruction = [
    'You are an assistant answering ONLY from the document.',
    'If the answer is not in the document, reply: "I don\'t see that in the document."'
  ].join(' ');

  const promptText =
    systemInstruction +
    '\n\n=== DOCUMENT START ===\n' +
    docText +
    '\n=== DOCUMENT END ===\n\n' +
    'User question: ' +
    userMessage;

  const payload = {
    contents: [
      { role: 'user', parts: [{ text: promptText }] }
    ],
    generationConfig: { temperature: 0.3, maxOutputTokens: 512 }
  };

  const response = UrlFetchApp.fetch(url, {
    method: 'post',
    muteHttpExceptions: true,
    contentType: 'application/json',
    headers: { 'x-goog-api-key': apiKey },
    payload: JSON.stringify(payload)
  });

  const code = response.getResponseCode();
  if (code !== 200) throw new Error(response.getContentText());

  const data = JSON.parse(response.getContentText());

  const answer =
    data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      ?.join('') || 'No response.';

  return { answer };
}
