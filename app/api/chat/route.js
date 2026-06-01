export async function POST(req) {
  const { message } = await req.json();

  const msg = message.toLowerCase();

  let reply =
    "I can answer questions about Rutuja Patil's skills, projects, education, and career goals.";

  if (msg.includes("project")) {
    reply = `
Projects:

1. AI Resume Chatbot
2. Employee Attendance Management System
3. E-bike Mobile App with Admin Dashboard
`;
  } else if (msg.includes("skill")) {
    reply = `
Skills:

• React Native
• JavaScript
• Next.js
• Java
• MySQL
• Firebase
• HTML
• CSS
• AI Fundamentals
`;
  } else if (msg.includes("education")) {
    reply = `
Education:

• BCA
• MCA (Pursuing)
`;
  } else if (msg.includes("career") || msg.includes("goal")) {
    reply = `
Career Goal:

Become an AI Software Engineer.
`;
  }

  return Response.json({ reply });
}