import { useState } from "react";
import Button from "./button";
import { subscribeToNewsletter } from "../services/mailing";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");

  const onFormSubmit = async (e) => {
    e.preventDefault();

    const suscribed = await subscribeToNewsletter(email);

    if (!suscribed) {
      return alert("ocurrio un error al suscribirse al newsletter");
    }

    alert("Te haz subscripto a nuestro newsletter on el email: " + email);
    setEmail("");
  };

  return (
    <form onSubmit={onFormSubmit} className="gap-3 flex items-center mt-4">
      <input
        className="border focus:outline-[#482BE7] text-[#1E0E62] border-[#15143966] bg-[#fbfbfb] rounded-full py-2 px-4"
        placeholder="ejemplo@email.com"
        type="email"
        required
        name="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button size="default" variant="primary">
        Suscribirme
      </Button>
    </form>
  );
}
