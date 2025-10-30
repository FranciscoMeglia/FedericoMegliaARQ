export const Navbar = () => {
  return (
    <nav className="w-full h-[70px]">
      <div className="w-[1200px] h-full m-auto flex items-center justify-between max-[1200px]:w-full max-[1200px]:p-4">
        <div className="h-full flex items-center justify-center">
          <h2>Federico Meglia</h2>
        </div>
        <div>
          <ul className="flex items-center justify-center gap-4">
            <li>
              <a href="#aboutMe" className="hover:opacity-50 duration-200">
                Sobre mi
              </a>
            </li>
            <li>
              <a href="#trajectory" className="hover:opacity-50 duration-200">
                Trayectoria
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:opacity-50 duration-200">
                Proyectos
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:opacity-50 duration-200">
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
