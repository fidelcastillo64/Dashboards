// src/components/SidebarItem.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface SidebarItemProps {
  icon: any; 
  title: string;
  statusNav: boolean;
  submenuItems?: { text: string; url: string }[];
  isActive: boolean;
  onClick: () => void;
  activeSubItem: string | null; // Nuevo prop
  onSubItemClick: (url: string) => void; // Nuevo prop
}
//el submenuitems es un array de objetos que contienen texto y url y opcional 
const SidebarItem: React.FC<SidebarItemProps> = ({ icon, title, statusNav, submenuItems , isActive, onClick, activeSubItem, onSubItemClick }) => {
  const hasSubmenu = submenuItems && submenuItems.length > 0;
  return (
    <>
      <button
        // Corrected className syntax: use template literals correctly.
        // The background and text colors are conditional based on the 'isActive' prop.
        className={`flex items-center p-2 rounded cursor-pointer w-full justify-center
          ${isActive ? 'bg-(--secondary) text-(--secondary-text)' : 'hover:bg-(--hover) text-(--text)'}`
        }
        onClick={onClick}
      >
        {/* The icon color should also be conditional based on 'isActive' */}
        <FontAwesomeIcon icon={icon} className={`text-2xl ${isActive ? 'text-(--active-text)' : 'text-(--text)'}`} />
        <span className={`pl-2 w-full flex justify-between ${!statusNav && 'hidden'}`}>
          {title}
          {hasSubmenu && (
            <FontAwesomeIcon
              icon="chevron-down"
              // The chevron rotation is now controlled by the 'isActive' prop.
              className={`text-xl transition-transform duration-300 ${isActive ? 'rotate-180' : 'rotate-0'}`}
            />
          )}
        </span>
      </button>

      {/* The submenu's visibility and height are also controlled by the 'isActive' prop */}
      {hasSubmenu && (
        <div
          className={`overflow-hidden transition-all duration-300 w-full ${!statusNav && 'hidden'} ${!isActive ? 'hidden' : 'block'}`}
        >
          <ul className="mt-2 space-y-1 ml-9">
            {submenuItems.map((item, index) => (
              <li key={index}>
                <span
                className={`text-(--text)  h-10 p-2 flex items-center rounded ${activeSubItem === item.url ? 'bg-(--secondary) text-(--secondary-text)' : 'hover:bg-(--hover)' } w-full block  cursor-pointer`}
                onClick={() => onSubItemClick(item.url)}
                >
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default SidebarItem;