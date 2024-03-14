import Image from "next/image";
import Button from "../components/button";
import { recoleta } from "../page";
import YouTubeCard from "../components/youtubeCard";
import { getLatestVideos } from "../services/youtube";

const latestYTVideos = await getLatestVideos();

export default function SobreMi() {
  return (
    <main>
      <div>{JSON.stringify(latestYTVideos)}</div>
      <section className="max-w-screen-xl gap-12 px-6 w-full mx-auto py-6 md:py-20">
        <div className="flex flex-col md:gap-8 md:flex-row items-center justify-between">
          <div className="flex flex-col flex-1">
            <h1 className="font-recoleta text-[32px] lg:text-[56px] text-[#1E0E62]">
              ¡Hola, soy Yolanda!
            </h1>
            <svg
              className="md:hidden"
              width="259"
              height="21"
              viewBox="0 0 259 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M256.622 9.51633C205.639 2.57167 154.014 7.83131 103.018 7.32398C69.296 6.97746 35.5483 5.2992 1.85447 5.13524C0.844318 5.13286 0.0376766 6.48948 0.0536389 8.17728C0.070211 9.86507 0.903332 11.2333 1.91287 11.2357C35.6031 11.3997 69.3471 13.0781 103.065 13.4246C153.97 13.9336 205.498 8.66551 256.389 15.6016C257.397 15.7362 258.266 14.4904 258.333 12.8113C258.395 11.1323 257.625 9.66122 256.622 9.51633Z"
                fill="#F4A952"
              />
            </svg>
            <svg
              className="lg:ml-12 hidden md:block"
              xmlns="http://www.w3.org/2000/svg"
              width="405"
              height="10"
              viewBox="0 0 405 10"
              fill="none"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M401.726 3.09556C322.135 -3.34073 241.417 2.43588 161.739 2.43819C109.053 2.42868 56.3383 1.08745 3.69288 1.26026C2.11453 1.26796 0.840583 2.63289 0.848653 4.32083C0.857677 6.00876 2.14576 7.36892 3.72316 7.36122C56.3629 7.18853 109.071 8.52986 161.753 8.53947C241.287 8.53969 321.853 2.7556 401.301 9.18427C402.876 9.30883 404.245 8.05406 404.368 6.37397C404.481 4.69405 403.292 3.23045 401.726 3.09556Z"
                fill="#F4A952"
              />
            </svg>
            <p className="text-[#454F5F] leading-relaxed mt-5 lg:mt-10 lg:max-w-lg">
              Hace tres años emigré a España con el objetivo de estudiar,
              mejorar mi calidad de vida y explorar Europa. Al compartir mi
              proceso de visa muchas personas comenzaron a consultarme y esa ha
              sido la mayor motivación para construir este proyecto: ayudar a
              cumplir el sueño de muchos.
            </p>
            <p className="text-[#454F5F] leading-relaxed mt-4 max-w-lg">
              Desde entonces ofrezco asesorías personalizadas, y me he
              especializado en este proceso brindando apoyo desde la elección de
              la universidad hasta completar todos los trámites. Te acompaño en
              cada paso, eliminando complicaciones y compartiendo mi experiencia
              para que no cometas ningún error. ¿Estás listo para dar el primer
              paso hacia tu futuro en España?
            </p>
            <Button
              className="lg:max-w-xs mt-11"
              variant="primary"
              size="large"
            >
              Quiero una asesoría
            </Button>
          </div>
          <div className="flex flex-1 justify-end mt-8">
            <Image
              src="/hero-sobre-mi.webp"
              alt="yolanda viajando"
              width={460}
              height={614}
            />
          </div>
        </div>
        {latestYTVideos.length && (
          <div className="mt-20">
            <h2 className="font-recoleta text-2xl text-center lg:text-[40px] text-[#1E0E62]">
              Lo último en YouTube
            </h2>
            <div className="mt-6 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {latestYTVideos.map((video) => (
                <YouTubeCard
                  key={video.id}
                  title={video.snippet.title}
                  img={video.snippet.thumbnails.medium.url}
                  id={video.id.videoId}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
