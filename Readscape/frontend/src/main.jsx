
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { BooksProvider } from "./context/BooksContext";
import { GoalsProvider } from "./context/GoalsContext";
import { ProfileProvider } from "./context/ProfileContext";

import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./services/AuthContext.jsx";

import "./index.css";
import "./BookRec.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BooksProvider>
        <GoalsProvider>
          <ProfileProvider>
            <App />
          </ProfileProvider>
        </GoalsProvider>
      </BooksProvider>
      </AuthProvider>
      
    </BrowserRouter>
    
  </StrictMode>
);
