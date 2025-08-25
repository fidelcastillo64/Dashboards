// src/fontawesome.js
import { library } from '@fortawesome/fontawesome-svg-core';


// Impotamos los íconos que necesitamos
import {
  faHome,
  faUser,
  faCog,
  faBars,
  faTimes,
  faVirusCovid,
  faChartLine,
  faChevronDown,
  faEllipsis
} from '@fortawesome/free-solid-svg-icons';

// Agrega los íconos a la biblioteca para que estén disponibles globalmente
library.add(faHome, faUser, faCog, faBars, faTimes, faVirusCovid, faChartLine, faChevronDown, faEllipsis);