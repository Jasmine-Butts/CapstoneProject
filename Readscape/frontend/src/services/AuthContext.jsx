import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children}) {
    const [user, setUser] = useState(() => {
        const saved = sessionStorage.getItem("user");
        const token = sessionStorage.getItem("readscapeToken");

        if (!saved || !token) {
            return null;
        }

        try {
            return JSON.parse(saved);
        } catch {
            return null;
        }
    });

    const login = (userData, token) => {
        console.log("[AUTH CONTEXT] Login function reached");

        sessionStorage.setItem("readscapeToken", token);
        sessionStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);

        console.log("[AUTH CONTEXT] Login state updated");

        window.dispatchEvent(new Event("readscape-auth-changed"));
    };

    const logout = () => {
        console.log("[AUTH CONTEXT] Logout initiated");

        sessionStorage.removeItem("readscapeToken");
        sessionStorage.removeItem("user");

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
        <AuthContext.Provider value={{ user, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}