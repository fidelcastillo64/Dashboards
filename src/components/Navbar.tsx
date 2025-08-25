import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useTranslation } from 'react-i18next';
import SidebarItem from './Elements/SidebarItem';
import { useState } from 'react';

interface NavbarProps {
  className?: string;
  statusNav: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

  // Define la lista de subelementos para 'Settings'
  const settingsSubmenu = [
    { text: "placeholder", url: '/ecommerce' },
    { text: "placeholder", url: '/analytics' },
    { text: "placeholder", url: '/security' },
    { text: "placeholder", url: '/users' },
  ];
  const usersSubmenu = [
    { text: "placeholder", url: '/users/profile' },
    { text: "placeholder", url: '/users/settings' },
  ];

function Navbar({ className, statusNav, onMouseEnter, onMouseLeave }: NavbarProps) {
  const { t } = useTranslation();

  // Estado para controlar el ítem activo/abierto
  const [activeItem, setActiveItem] = useState<string | null>();
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null); // Nuevo estado para el subelemento

  // Maneja el clic en un ítem del menú
  const handleItemClick = (title: string) => {
    //seleciona el ítem activo
    setActiveItem(activeItem === title ? null : title);
    // Deselecciona cualquier subelemento al cambiar de menú principal
    //setActiveSubItem(null); 
  };

  const handleSubItemClick = (url: string) => {
    setActiveSubItem(url);
    // Mantén el ítem principal abierto al seleccionar un subelemento
    // setActiveItem(null); 
  };

  return (
  <aside className={`fixed flex flex-col top-0 px-5 left-0 h-screen transition-all duration-300 ease-in-out z-50 border-r border-(--border)
    bg-(--background)
    ${className}
    xl:translate-x-0
    `}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    >
      <div className="flex items-center h-16 text-(--text) justify-center ">
        <FontAwesomeIcon icon="chart-line" className='text-(--text) text-2xl ' />
        <h1 className={`${!statusNav ? 'hidden' : 'display'} text-lg font-semibold text-(--text) p-2 `} >Dashboards</h1>
      </div>
      <nav className="flex-1 mt-3 xl:mt-0">
        {/* subencabezado */}
        <h2 className={`mb-4 text-xs uppercase flex leading-[20px] text-(--text)  pt-3 ${statusNav ? 'justify-start' : 'justify-center'}`}>
          <span className={`${!statusNav ? 'hidden' : 'display'} `} >Menu</span>
          <div className={`${statusNav ? 'hidden' : 'display'}`} >
            <FontAwesomeIcon icon={'ellipsis'} className='text-(--text) text-2xl' />
          </div>
        </h2>

        <ul className="space-y-2">
          <li>
            <SidebarItem
              icon="home"
              title={t('sidebar.Inicio')} // pasamos el codigo del titulo
              statusNav={statusNav}
              isActive={activeItem === 'sidebar.Inicio'} // Pasa el estado de activo
              onClick={() => handleItemClick('sidebar.Inicio')} // Pasa el manejador de clic
              // Pasa el estado del subelemento activo y la función de clic
              activeSubItem={activeSubItem}
              onSubItemClick={handleSubItemClick}
            />
          </li>
          <li>
            <SidebarItem
              icon="cog"
              title={t('menu.settings')} // Ejemplo con i18n
              statusNav={statusNav}
              submenuItems={settingsSubmenu}
              isActive={activeItem === t('menu.settings')} // Pasa el estado de activo
              onClick={() => handleItemClick(t('menu.settings'))} // Pasa el manejador de clic
              // Pasa el estado del subelemento activo y la función de clic
              activeSubItem={activeSubItem} 
              onSubItemClick={handleSubItemClick}
              >
            </SidebarItem>
          </li>
          <li>
            <SidebarItem
              icon="user"
              title={t('menu.users')} // Ejemplo con i18n
              statusNav={statusNav}
              submenuItems={usersSubmenu}
              isActive={activeItem === t('menu.users')} // Pasa el estado de activo
              onClick={() => handleItemClick(t('menu.users'))} // Pasa el manejador de clic
              // Pasa el estado del subelemento activo y la función de clic
              activeSubItem={activeSubItem} 
              onSubItemClick={handleSubItemClick}
              >
            </SidebarItem>
          </li>
        </ul>
      </nav>
    </aside>
  )
}


export default Navbar;
