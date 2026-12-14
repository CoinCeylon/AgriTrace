import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    loginUser,
    registerUser,
    getProfile
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        let active = true;

        const initialize = async () => {

            const token =
                sessionStorage.getItem("token");

            if (!token) {
                if (active) setLoading(false);
                return;
            }

            try {

                const data = await getProfile();

                if (active) {
                    setUser(data.user);
                }

            } catch {

                if (active) {
                    sessionStorage.removeItem("token");
                    setUser(null);
                }

            } finally {

                if (active) setLoading(false);
            }
        };

        initialize();

        return () => {
            active = false;
        };

    }, []);

    const login = async (credentials) => {

        const data = await loginUser(credentials);

        sessionStorage.setItem(
            "token",
            data.token
        );

        setUser(data.user);

        return data.user;
    };

    const register = async (details) => {

        const data = await registerUser(details);

        sessionStorage.setItem(
            "token",
            data.token
        );

        setUser(data.user);

        return data.user;
    };

    const logout = () => {

        sessionStorage.removeItem("token");

        setUser(null);
    };

    return (

        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider"
        );
    }

    return context;
};
