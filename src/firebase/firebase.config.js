import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "AIzaSyAXcnO1Ic6kus0Mzhozt7D9ocpVv0UxJ_o",
//   authDomain: "pet-care-946a3.firebaseapp.com",
//   projectId: "pet-care-946a3",
//   storageBucket: "pet-care-946a3.firebasestorage.app",
//   messagingSenderId: "434281182726",
//   appId: "1:434281182726:web:de34ff41cf8fed84073587"
// };


const firebaseConfig = {
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
