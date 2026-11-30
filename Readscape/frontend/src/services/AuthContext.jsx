import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {


    const [token, setToken] = useState(() => 
      sessionStorage.getItem("readscapeToken")  
    );

    const [user, setUser] = useState(() => {
        const saved = sessionStorage.getItem("user");
        const savedToken = sessionStorage.getItem("readscapeToken");

        if (!saved || !savedToken) {
            return null;
        }

        try {
            return JSON.parse(saved);
        } catch {
            return null;
        }
    });

    const login = (userData, newToken) => {
        console.log("[AUTH CONTEXT] Login function reached");

        if (!userData || typeof newToken !== "string"
            || !newToken.trim()
        ) {
            console.error("[AUTH CONTEXT] Missing user or token");

            return false;
        }

        sessionStorage.setItem("readscapeToken", newToken);
        sessionStorage.setItem("user", JSON.stringify(userData));

        setToken(newToken);
        setUser(userData);

        console.log("[AUTH CONTEXT] Login state updated");

        window.dispatchEvent(new Event("readscape-auth-changed"));

        return true;
    };

    const logout = () => {
        console.log("[AUTH CONTEXT] Logout initiated");

        sessionStorage.removeItem("readscapeToken");
        sessionStorage.removeItem("user");

        setToken(null);
        setUser(null);

        window.dispatchEvent(new Event("readscape-auth-changed"));
    };

    useEffect(() => {
        console.log("[AUTH STATE]", {
            userExists: !!user,
            tokenExists: !!token
        });
    }, [user, token]);


    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!user && !!token}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}