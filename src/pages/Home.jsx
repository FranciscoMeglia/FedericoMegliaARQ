// Data
import data from "../data/data.json";
// Components
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { ProjectCard } from "../components/ProjectCard";
// Images
import profilePicture from "../assets/Profile picture.jpg";
import buildPicture from "../assets/build.png";
import bgTest from "../assets/bgTest.png";
import whatsappIcon from "../assets/whatsappIcon.png";

export const Home = () => {
  return (
    <div className="w-full h-screen">
      <Navbar />
      {/* Main section */}
      <main
        className="w-[1200px] h-[500px] flex items-center m-auto relative rounded-br-4xl shadow-md bg-black max-[1200px]:w-full"
        style={{
          backgroundImage: `url(${bgTest})`,
        }}
      >
        <div className="pl-20">
          <h1 className="text-4xl font-extrabold text-white">
            Federico Meglia ARQ
          </h1>
          <p className="w-[350px] mt-3 font-light text-white">
            Descubriendo la arquitectura desde adentro. Soy estudiante de la
            FADU (UBA) y comparto mi evolución, aprendizajes y proyectos
            mientras me formo como arquitecto.
          </p>
          <div className="mt-5">
            <a
              className="px-5 py-2 rounded-sm font-semibold text-black bg-white border-2 border-white hover:bg-black hover:border-black hover:text-white duration-200"
              href="#projects"
            >
              Proyectos
            </a>
          </div>
        </div>
        <a href="#">
          <img
            className="h-10  absolute bottom-6 right-6 rounded-full hover:opacity-50 duration-200"
            src={whatsappIcon}
            alt="whatsapp icon"
          />
        </a>
      </main>

      {/* About me section */}
      <article
        id="aboutMe"
        className="w-[1200px] h-[500px] flex items-center justify-between m-auto mt-20 rounded-2xl max-[1200px]:w-full max-[1200px]:h-auto max-[1200px]:p-10"
      >
        <div className="w-[1px] h-full py-10 pl-10 max-[1200px]:hidden">
          <div className="w-[1px] h-full bg-black"></div>
        </div>
        <div className="w-full h-full flex items-center justify-between gap-10 rounded-2xl p-10 shadow-[20px_20px_0px_#0D141C30] max-[1200px]:p-6">
          <div className="w-1/2 flex flex-col content-between justify-start">
            <h2 className="text-4xl font-bold">Sobre mi</h2>
            <p className="mt-2">
              ¡Hola! Soy Federico Meglia, estudiante de Arquitectura en la
              Universidad de Buenos Aires (FADU-UBA). Actualmente estoy cursando
              el segundo año de la carrera, donde día a día voy desarrollando mi
              mirada proyectual y mi pasión por el diseño, el espacio y la
              funcionalidad. Me interesa explorar cómo la arquitectura puede
              mejorar la vida de las personas, tanto desde lo estético como
              desde lo práctico. En este portfolio vas a encontrar algunos de
              mis trabajos académicos y personales, donde intento reflejar mi
              evolución como futuro arquitecto. Creo en una arquitectura que
              dialogue con el entorno, que respete el contexto y que aporte
              valor social. Sigo aprendiendo, experimentando y buscando nuevas
              formas de expresar ideas a través del diseño y la construcción.
            </p>
            <div className="mt-5">
              <a
                href="#trajectory"
                className="px-5 py-2 rounded-sm font-semibold text-white bg-black border-2 border-black hover:bg-white hover:border-black hover:text-black duration-200"
              >
                Trayectoria
              </a>
            </div>
          </div>
          <div
            className="w-1/2 h-full rounded-xl max-[1200px]:h-[400px]"
            style={{
              backgroundImage: `url(${profilePicture})`,
              backgroundSize: "cover",
            }}
          ></div>
        </div>
      </article>

      {/* Trajectory section */}
      <div
        id="trajectory"
        className="w-[1200px] h-[1200px] m-auto mt-20 relative rounded-2xl overflow-hidden bg-[#0D141C] max-[1200px]:w-full"
      >
        <h2 className="pt-20 text-4xl font-bold text-center text-white">
          Mi trayectoria
        </h2>
        <img
          className="absolute -bottom-5 -right-5"
          src={buildPicture}
          alt="build image"
        />
      </div>

      {/* Projects section */}
      <div
        id="projects"
        className="w-[1200px] m-auto mt-20 max-[1200px]:w-full"
      >
        <div>
          <h2 className="text-4xl font-bold text-center text-black">
            Mis proyectos
          </h2>
          <p className="text-center">Texto de apoyo</p>
        </div>
        <div className="w-full mt-10 flex items-center justify-center flex-wrap gap-4">
          {data.projects.map(({ title, desc, imgsPaths }) => {
            return (
              <ProjectCard
                key={title}
                title={title}
                desc={desc}
                imgsPaths={imgsPaths}
              />
            );
          })}
        </div>
      </div>

      {/* Filosofy section */}
      <div className="w-full h-[2000px] mt-20 relative overflow-hidden bg-[#0D141C]">
        <div className="w-[1200px] m-auto max-[1200px]:w-full max-[1200px]:p-4">
          <h2 className="pt-20 text-4xl font-bold text-center text-white">
            Mi Filosofia
          </h2>
          <p className="mt-5 text-white font-thin">
            "Creo que la arquitectura va mucho más allá de proyectar espacios;
            es una forma de pensar, de observar el mundo y de transformarlo.
            Cada línea que dibujo es un intento de encontrar equilibrio entre lo
            estético y lo funcional, entre lo humano y lo técnico. Me apasiona
            la idea de crear lugares que cuenten historias, que dialoguen con su
            entorno y que mejoren la vida de quienes los habitan. Para mí, ser
            arquitecto no es solo construir, es tener la sensibilidad para
            imaginar lo que aún no existe y el compromiso de hacerlo realidad
            con responsabilidad y criterio..."
          </p>
        </div>
        <img
          className="absolute -bottom-5 -left-5"
          src={buildPicture}
          alt="build image"
        />
      </div>

      {/* Contact section */}
      <div id="contact" className="w-[1200px] m-auto mt-20 max-[1200px]:w-full">
        <div className="w-full text-center">
          <h2 className="text-4xl font-bold text-center text-black">
            Contacto
          </h2>
          <p>Pongamonos en contacto</p>
          <div className="w-full h-[400px] mt-10 flex items-center justify-between bg-white rounded-2xl">
            <div className="w-[30%] h-full p-6">
              <div className="w-full h-full flex flex-col items-center justify-between border-l-2 border-black">
                <div className="w-full h-24 flex items-start justify-between bg-yellow-200">
                  <div className="w-[20%] h-0.5 bg-black"></div>
                  <div className="w-[80%] h-full bg-red-200"></div>
                </div>
                <div className="w-full h-24 flex items-start justify-between bg-yellow-200">
                  <div className="w-[20%] h-0.5 bg-black"></div>
                  <div className="w-[80%] h-full bg-red-200"></div>
                </div>
                <div className="w-full h-24 flex items-start justify-between bg-yellow-200">
                  <div className="w-[20%] h-0.5 bg-black"></div>
                  <div className="w-[80%] h-full bg-red-200"></div>
                </div>
              </div>
            </div>
            <div className="w-[40%] h-full p-6">
              <div className="w-full h-full bg-yellow-50"></div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer section */}
      <Footer />
    </div>
  );
};
