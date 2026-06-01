export async function POST(req) {
  const { message } = await req.json();

  const msg = message.toLowerCase();

  let reply = "I couldn't find that information.";

  if (msg.includes("project")) {
    reply = `
Projects:
1. AI Resume Chatbot
2. Employee Attendance Management
3. E-bike Mobile App with Admin Dashboard
`;
  } else if (msg.includes("skill")) {
    reply = `
Skills:
React Native, JavaScript, Next.js,
Java, MySQL, Firebase, HTML, CSS
`;
  } else if (msg.includes("education")) {
    reply = `
BCA Graduate
MCA Pursuing
`;
  }

  return Response.json({ reply });
}