import Link from "next/link";
import { recoleta } from "../page";
import ContactPlane from "../components/contactPlane";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouYubeIcon,
} from "../components/icons";
import Passport from "../components/passport";
import ContactForm from "../components/contactForm";

export default function Contact() {
  return (
    <main className="relative">
      <ContactPlane />
      <Passport />
      <section className="bg-[url('/bg-contact.webp')] bg-cover bg-center">
        <div className="max-w-screen-xl px-6 w-full mx-auto py-20">
          <div className="flex justify-between">
            <div className="flex flex-col">
              <h1 className={`${recoleta.className} lg:text-[56px] text-white`}>
                ¡Es tiempo de <br /> comenzar!
              </h1>
              <svg
                className="-mt-2 ml-4"
                width="213"
                height="13"
                viewBox="0 0 213 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M210.888 5.9296C168.972 -1.17617 126.566 3.91963 84.6593 3.25078C56.9483 2.79746 29.2115 1.01239 1.52377 0.741706C0.69369 0.736118 0.0351463 2.09011 0.0536096 3.77787C0.0725739 5.46561 0.761508 6.83642 1.59108 6.84202C29.2758 7.11276 57.0096 8.89788 84.7176 9.35125C126.549 10.0214 168.875 4.91687 210.715 12.0138C211.544 12.1516 212.254 10.9086 212.304 9.22977C212.35 7.55105 211.712 6.07766 210.888 5.9296Z"
                  fill="#F4A952"
                />
              </svg>
              <p className="text-white leading-relaxed mt-10 max-w-[35ch]">
                Envíame un mensaje contándome tu caso y vamos a comenzar tu plan
                migratorio.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="max-w-screen-xl px-6 w-full mx-auto py-20">
        <div className="flex flex-col items-center">
          <h2
            className={`${recoleta.className} text-center lg:text-[40px] text-[#1E0E62]`}
          >
            ¡Estemos en contacto!
          </h2>
          <svg
            width="368"
            height="11"
            viewBox="0 0 368 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M365.474 3.9473C292.923 -2.61409 219.364 3.0353 146.744 2.9122C98.7246 2.81976 50.6777 1.39559 2.69586 1.48552C1.25734 1.49075 0.0983836 2.85363 0.108396 4.54154C0.119277 6.22943 1.2954 7.59158 2.73306 7.58637C50.7096 7.49653 98.7514 8.92079 146.766 9.01332C219.255 9.13874 292.675 3.48163 365.096 10.0352C366.531 10.1622 367.777 8.90963 367.887 7.22978C367.987 5.55008 366.901 4.08465 365.474 3.9473Z"
              fill="#F4A952"
            />
          </svg>
          <div className="flex items-center gap-10 mt-14">
            <Link
              href="/"
              className="border border-[#EBEFF6] rounded-md h-36 w-36 grid place-items-center"
            >
              <WhatsAppIcon className="text-[#482BE7] w-[90px] h-[90px]" />
            </Link>
            <Link
              href="/"
              className="border border-[#EBEFF6] rounded-md h-36 w-36 grid place-items-center"
            >
              <YouYubeIcon className="text-[#482BE7] w-[90px] h-[90px]" />
            </Link>
            <Link
              href="/"
              className="border border-[#EBEFF6] rounded-md h-36 w-36 grid place-items-center"
            >
              <InstagramIcon className="text-[#482BE7] w-[90px] h-[90px]" />
            </Link>
            <Link
              href="/"
              className="border border-[#EBEFF6] rounded-md h-36 w-36 grid place-items-center"
            >
              <FacebookIcon className="text-[#482BE7] w-[90px] h-[90px]" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
