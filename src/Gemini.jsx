// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI("AIzaSyDlD8bSCKCcFn93VaSDXhMzcNf2iHUr75A");

// async function runChat(prompt) {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-pro" });

//     const response = await model.generateContent(prompt);

//     return response.response.text();
//     return response.text();
//   } catch (err) {
//     console.error("Gemini API Error:", err);
//     throw err;
//   }
// }

// export default runChat;


import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  "AIzaSyC4PxED4KXjheEnYpBR8gj5C--kqEnnw9E"
);

async function runChat(prompt) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2-pro"
    });

    const result = await model.generateContent(prompt);
    return result.response.text();

  } catch (err) {
    console.error("Gemini API Error:", err);
    throw err;
  }
}

export default runChat;



























