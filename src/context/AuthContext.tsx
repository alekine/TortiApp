import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import api from "../api/axios";

interface Usuario {
    _id: string;
    fullName: string;
    telefono: number;
    direccion: string;
    rol: string;
}

interface TokenPayload {
    usuario_id: string;
}

interface AuthContextType {
    usuario: Usuario | null;
    loading: boolean;
    login: (token: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: any) => {

    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [loading, setLoading] = useState(true);

    // Cargar sesión automáticamente al abrir app
    useEffect(() => {
        cargarUsuario();
    }, []);

    const cargarUsuario = async () => {
        try {
            const token = await AsyncStorage.getItem("token");

            if (!token) {
                setUsuario(null);
                setLoading(false);
                return;
            }

            const decoded = jwtDecode<TokenPayload>(token);

            const response = await api.get(
                `/cuentas/obtener/cuenta/${decoded.usuario_id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setUsuario(response.data);

        } catch (error) {
            console.log("Error cargando usuario", error);
            setUsuario(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (token: string) => {
        await AsyncStorage.setItem("token", token);
        await cargarUsuario();
    };

    const logout = async () => {
        await AsyncStorage.removeItem("token");
        setUsuario(null);
    };

    return (
        <AuthContext.Provider value={{ usuario, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);