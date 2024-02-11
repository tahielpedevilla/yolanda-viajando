import Link from "next/link";
import Button from "./button";
import { getConsultances } from "../services/contentful";

const consultances = await getConsultances();
const colors = [
  {
    text: "#27B3A3",
    bg: "#EFFFFD",
  },
  {
    text: "#E93A7D",
    bg: "#FFF0F6",
  },
  {
    text: "#F4A952",
    bg: "#FFF8EF",
  },
];

export default function Planes() {
  return (
    <div className="flex justify-center gap-8 mt-16">
      {consultances.map(({ fields: c }, i) => (
        <article
          key={c.title}
          className="border flex-1 h-fit border-[#E5E7EB] rounded-[32px] p-8 flex flex-col gap-8 text-left hover:shadow-[24px_36px_64px_rgba(77,77,77,0.15)] transition-shadow duration-300 bg-white"
        >
          <span
            className={`text-[${colors[i].text}] bg-[${colors[i].bg}] py-2 px-3 rounded-full w-fit`}
          >
            {c.label}
          </span>
          <div className="flex items-start">
            {c.price_starting_at && (
              <span className="text-sm text-[#1E0E62] mt-0.5">
                Desde <span className="text-lg">$</span>
              </span>
            )}
            <span className="text-[58px] font-bold leading-none tracking-tighter text-[#1E0E62]">
              {c.price}
            </span>
            <span className="text-xs font-bold text-[#C8C9D0] self-end mb-1.5">
              /pago único
            </span>
          </div>
          <div className="rounded-3xl bg-[#F9F9F9] p-6 flex flex-col items-start">
            <p className="text-[#1E0E62] text-[20px] font-bold">{c.title}</p>
            <p className="text-sm text-[#454F5F]">{c.description}</p>
          </div>
          <ul className="px-6 space-y-4">
            {c.services.map((s) => (
              <li key={s} className="flex items-center">
                <CheckIcon /> {s}
              </li>
            ))}
          </ul>
          <Link href={c.url || "#"}>
            <Button
              className="flex items-center flex-row w-full"
              size="large"
              variant="primary"
            >
              Solicitar
            </Button>
          </Link>
        </article>
      ))}

      {/* <article className="border flex-1 h-fit border-[#E5E7EB] rounded-[32px] p-8 flex flex-col gap-8 text-left hover:shadow-[24px_36px_64px_rgba(77,77,77,0.15)] transition-shadow duration-300 bg-white">
        <span className="text-[] bg-[] py-2 px-3 rounded-full w-fit">
          Más Popular
        </span>
        <div className="flex items-start">
          <span className="text-sm text-[#1E0E62] mt-0.5">
            <span className="text-lg">$</span>
          </span>
          <span className="text-[58px] font-bold leading-none tracking-tighter text-[#1E0E62]">
            55
          </span>
          <span className="text-xs font-bold text-[#C8C9D0] self-end mb-1.5">
            /pago único
          </span>
        </div>
        <div className="rounded-3xl bg-[#F9F9F9] p-6 flex flex-col items-start">
          <p className="text-[#1E0E62] text-[20px] font-bold">
            Asesoría express
          </p>
          <p className="text-sm text-[#454F5F]">
            Perfecta para resolver dudas o trámites concretos.
          </p>
        </div>
        <ul className="px-6 space-y-4">
          <li className="flex items-center">
            <CheckIcon /> Asesoría personalizada de 60 minutos.
          </li>
          <li className="flex items-center">
            <CheckIcon /> Resuelvo todas las dudas concretas.
          </li>
          <li className="flex items-center">
            <CheckIcon /> Brindo información necesaria ese mismo día.
          </li>
        </ul>
        <Link href="#">
          <Button
            className="flex items-center flex-row w-full"
            size="large"
            variant="primary"
          >
            Solicitar
          </Button>
        </Link>
      </article>
      <article className="border flex-1 h-fit border-[#E5E7EB] rounded-[32px] p-8 flex flex-col gap-8 text-left hover:shadow-[24px_36px_64px_rgba(77,77,77,0.15)] transition-shadow duration-300 bg-white">
        <span className="text-[#F4A952] bg-[#FFF8EF] py-2 px-3 rounded-full w-fit">
          Comenzar de cero
        </span>
        <div className="flex items-start">
          <span className="text-sm text-[#1E0E62] mt-0.5">
            <span className="text-lg">$</span>
          </span>
          <span className="text-[58px] font-bold leading-none tracking-tighter text-[#1E0E62]">
            285
          </span>
          <span className="text-xs font-bold text-[#C8C9D0] self-end mb-1.5">
            /pago único
          </span>
        </div>
        <div className="rounded-3xl bg-[#F9F9F9] p-6 flex flex-col items-start">
          <p className="text-[#1E0E62] text-[20px] font-bold">
            Asesoría completa
          </p>
          <p>
            Estás decidido a comenzar de cero y no quieres cometer ningún error.
          </p>
        </div>
        <ul className="px-6 space-y-4">
          <li className="flex items-center">
            <CheckIcon /> Asesoría personalizada semanalmente.
          </li>
          <li className="flex items-center">
            <CheckIcon /> Resuelvo todas las dudas en el proceso.
          </li>
          <li className="flex items-center">
            <CheckIcon /> Te brindo información complementaria vía WhatsApp.
          </li>
          <li className="flex items-center">
            <CheckIcon /> El proceso termina cuando recibas tu Visa.
          </li>
        </ul>
        <Link href="#">
          <Button
            className="flex items-center flex-row w-full"
            size="large"
            variant="primary"
          >
            Solicitar
          </Button>
        </Link>
      </article> */}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      className="inline mr-3 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M7.99967 1.33301C4.31967 1.33301 1.33301 4.31967 1.33301 7.99967C1.33301 11.6797 4.31967 14.6663 7.99967 14.6663C11.6797 14.6663 14.6663 11.6797 14.6663 7.99967C14.6663 4.31967 11.6797 1.33301 7.99967 1.33301ZM6.19301 10.8597L3.79967 8.46634C3.53967 8.20634 3.53967 7.78634 3.79967 7.52634C4.05967 7.26634 4.47967 7.26634 4.73967 7.52634L6.66634 9.44634L11.253 4.85967C11.513 4.59967 11.933 4.59967 12.193 4.85967C12.453 5.11967 12.453 5.53967 12.193 5.79967L7.13301 10.8597C6.87967 11.1197 6.45301 11.1197 6.19301 10.8597Z"
        fill="#25DAC5"
      />
    </svg>
  );
}
