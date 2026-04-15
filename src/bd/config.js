
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "TU_ID_MENSAJERIA",
  appId: "TU_APP_ID"
};

// Inicializamos la app y los servicios
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);      // Base de datos (Firestore)
export const storage = getStorage(app);    // Almacenamiento de archivos (Storage)