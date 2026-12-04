// Configuración del proyecto de Firebase (no es secreta: identifica el proyecto).
export const firebaseConfig = {
  apiKey: 'AIzaSyBGU7LNm1I36GN_vjzOmEHO6yVB1oClMFo',
  authDomain: 'ot-cuadrillas.firebaseapp.com',
  projectId: 'ot-cuadrillas',
  storageBucket: 'ot-cuadrillas.firebasestorage.app',
  messagingSenderId: '936584539568',
  appId: '1:936584539568:web:5f8a5ec142f97629bd3a75'
};

// Cuenta que siempre tiene permisos de supervisor (debe coincidir con firestore.rules).
export const CORREO_ADMIN = 'angelsridi27@gmail.com';

// Los operarios entran con un usuario corto; internamente se usa usuario@DOMINIO.
export const DOMINIO_USUARIOS = 'cuadrillas.app';

// Número de OT que se imprime en el PDF mientras no esté definida la numeración oficial.
// Cuando se defina, poner '' para que el PDF use el número de cada OT.
export const NRO_OT_PDF = 'xxxx-xx-xx';

// App de poda (mismo proyecto de Firebase y mismo sitio: la sesión del administrador se comparte).
export const URL_APP_PODA = 'https://angelsridi27-creator.github.io/poda-epec/';

// Tablero de licencias y recierres (Apps Script aparte).
export const URL_TABLERO_LICENCIAS = 'https://script.google.com/macros/s/AKfycbxA_SO7NAzyMpFCOc70ckOFwm1sqpw3poZ0oMZ2y_TZiNYBQtl4DYDxZGpwkHmFxJ7eRA/exec';

// Web app de Apps Script (planilla APP_Poda) que cambia contraseñas y elimina usuarios.
// Es la misma dirección que usa la app de poda para las fotos.
export const URL_ADMIN_USUARIOS = 'https://script.google.com/macros/s/AKfycbz0IMl0nAI7lY8rtjzImtL0_URi38BNl3EETrYz1XiPKWCrdMZiMpM_PG4kfoh53UQ4CQ/exec';

// Nombre de la app y firma
export const TITULO_APP = 'Mantenimiento General Franja de Servidumbre';
export const FIRMA = 'Desarrollado por Angel Sridi';

export const VERSION_APP = '1.10.0';
