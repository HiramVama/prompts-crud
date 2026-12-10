import { NavLink } from "react-router";
import { RxHome, RxFilePlus, RxClipboard } from "react-icons/rx";

const SideBar = () => (
    <section className="sidebar">
        <nav aria-label="Navegación principal">
            <ul>
                <li>
                    <NavLink to="/" end aria-label="Inicio" title="Inicio">
                        <RxHome size={32} />
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/new" aria-label="Nuevo prompt" title="Nuevo prompt">
                        <RxFilePlus size={32} />
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/manage" aria-label="Administrar prompts" title="Administrar prompts">
                        <RxClipboard size={32} />
                    </NavLink>
                </li>
            </ul>
        </nav>
    </section>
);

export default SideBar;
