import { useState } from "react";
import Button from "./button";
import { subscribeToNewsletter } from "../services/mailing";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const toggleIsLoading = () => setIsLoading((value) => !value);

  const onFormSubmit = async (e) => {
    e.preventDefault();
    toggleIsLoading();
    const suscribed = await subscribeToNewsletter(email);

    toggleIsLoading();
    if (!suscribed) {
      return alert("ocurrio un error al suscribirse al newsletter");
    }

    alert("Te haz subscripto a nuestro newsletter con el email: " + email);
    setEmail("");
  };

  return (
    <form
      onSubmit={onFormSubmit}
      className="gap-3 flex flex-col sm:flex-row sm:items-center mt-4"
    >
      <input
        className="border text-[#1E0E62] flex-grow border-[#15143966] bg-[#fbfbfb] rounded-full py-2 px-4 w-full"
        placeholder="ejemplo@email.com"
        type="email"
        required
        name="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button disabled={isLoading} size="default" variant="primary">
        Suscribirme
      </Button>
    </form>
  );
}
