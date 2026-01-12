import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDeCDujH0pj4gu13o_CZTz9Ih2wlsGE2wE",
  authDomain: "iot-project-34f42.firebaseapp.com",
  projectId: "iot-project-34f42",
  storageBucket: "iot-project-34f42.appspot.com",
  messagingSenderId: "373605715974",
  appId: "1:373605715974:web:7f5c26910c7d28aa2b3387",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);