export async function sendContactEmail({
  firstName,
  lastName,
  email,
  phone,
  nacionality,
  description,
}) {
  const response = await fetch("/api/send-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
      email,
      phone,
      nacionality,
      description,
    }),
  });

  const json = await response.json();

  if (!json?.response?.body?.messageId) return false;

  return true;
}

export async function subscribeToNewsletter(email) {
  const response = await fetch("/api/suscribe-to-newsletter", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  const json = await response.json();
  console.log(json);
  if (!json.id) {
    return false;
  }

  return true;
}
