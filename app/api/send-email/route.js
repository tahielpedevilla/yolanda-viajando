const SibApiV3Sdk = require("@getbrevo/brevo");
import brevoService from "@/app/_config/brevoEmail";

export async function POST(request) {
  try {
    const { firstName, lastName, email, phone, nacionality, description } =
      await request.json();

    let sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

    (sendSmtpEmail.to = [
      {
        email: process.env.EMAIL_SEND_TO,
      },
    ]),
      (sendSmtpEmail.templateId = 1);
    sendSmtpEmail.params = {
      firstName,
      lastName,
      email,
      phone,
      nacionality,
      description,
    };

    const response = await brevoService.sendTransacEmail(sendSmtpEmail);

    return Response.json({ message: "email sended", response });
  } catch (error) {
    console.log(error);
    return Response.json({ message: "server error", error });
  }
}
