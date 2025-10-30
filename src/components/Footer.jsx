import arroUpIcon from "../assets/arrowUpIcon.png";

export const Footer = () => {
  return (
    <footer className="w-full mt-20 bg-[#0D141C]">
      <div className="w-[1200px] h-[300px] m-auto max-[1200px]:w-full max-[1200px]:p-4">
        <div className="w-full h-[85%] flex items-center justify-between">
          <div className="w-[20%] h-full py-6">
            <h2 className="text-base font-bold text-white">
              Federico Meglia ARQ
            </h2>
            <p className="text-xs font-light text-white/70">
              Diseñando los espacios del mañana con la tecnologia y pasion hoy
            </p>
          </div>
          <div className="w-[20%] h-full py-6">
            <h2 className="text-base font-bold text-white">Enlaces rápidos</h2>
            <ul>
              <li>
                <a className="text-white/70 hover:text-white" href="#">
                  Inicio
                </a>
              </li>
              <li>
                <a className="text-white/70 hover:text-white" href="#aboutMe">
                  Sobre mi
                </a>
              </li>
              <li>
                <a
                  className="text-white/70 hover:text-white"
                  href="#trajectory"
                >
                  Trayectoria
                </a>
              </li>
              <li>
                <a className="text-white/70 hover:text-white" href="#projects">
                  Proyectos
                </a>
              </li>
              <li>
                <a className="text-white/70 hover:text-white" href="#contact">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          <div className="w-[20%] h-full py-6">
            <h2 className="text-base font-bold text-white">Contacto</h2>
            <p className="text-xs font-light text-white/70">
              Av Juramento 1715 CABA , Argentina
            </p>
            <p className="text-xs font-light text-white/70">
              +54 9 2342 400217
            </p>
            <p className="text-xs font-light text-white/70">
              federicomeglia@gmail.com
            </p>
          </div>
        </div>
        <div className="w-full h-[15%] pt-2 pb-2 border-t border-white flex items-center justify-between">
          <div>
            <a href="#">
              <div className="w-7 h-7 flex items-center justify-center rounded-md bg-white cursor-pointer hover:opacity-50 duration-200">
                <img className="h-7" src={arroUpIcon} alt="arrowUp icon" />
              </div>
            </a>
          </div>
          <div>
            <p className="text-white">
              © 2025 Federico Meglia Arq. Todos los derechos reservados.
            </p>
          </div>
          <div className="flex gap-1.5">
            <p className="text-white opacity-30">Web Developed by</p>
            <a
              href="https://www.linkedin.com/in/franciscomeglia/"
              target="blank"
              className="text-white opacity-30 hover:opacity-90 duration-200"
            >
              Francisco Meglia
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
