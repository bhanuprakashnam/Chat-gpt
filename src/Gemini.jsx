

// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(
//   "AIzaSyCwk11RUYcs4knzk0piBz9tEiWu1Xj0-uA"
// );

// async function runChat(prompt) {
//   try {
//     const model = genAI.getGenerativeModel({
//       model: "gemini-2.0-pro",
//     });

//     const result = await model.generateContent(prompt);
//     return result.response.text();

//   } catch (err) {
//     console.error("Gemini API Error:", err);
//     throw err;
//   }
// }

// export default runChat;

export default async function runChat(prompt) {
  const API_KEY = import.meta.env.VITE_API_KEY;

  console.log("API KEY:", API_KEY); // ✅ moved before return

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    const data = await res.json();

    console.log("API RESPONSE:", data); // ✅ debug

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    return text || "No response from AI"; // ✅ safe return
  } catch (err) {
    console.error("Error:", err);
    return "Error occurred";
  }
}



























