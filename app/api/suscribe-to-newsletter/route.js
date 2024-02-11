const SibApiV3Sdk = require("@getbrevo/brevo");
import brevoService from "@/app/_config/brevoEmail";

export async function POST(request) {
  try {
    const { email } = await request.json();

    const response = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "api-key": process.env.EMAIL_API_KEY,
      },
      body: JSON.stringify({ email, listIds: [2] }),
    });

    const json = await response.json();

    return Response.json(json);
  } catch (error) {
    console.log(error);
    return Response.json({ message: "server error", error });
  }
}
