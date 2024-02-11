const SibApiV3Sdk = require("@getbrevo/brevo");

const brevoService = new SibApiV3Sdk.TransactionalEmailsApi();

const apiKey = brevoService.authentications["apiKey"];
apiKey.apiKey = process.env.EMAIL_API_KEY;

export default brevoService;
