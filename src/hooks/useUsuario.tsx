import { useEffect, useState } from "react";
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

export function useUsuario() {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const obtenerUsuario = async () => {
            try {
                const token = await AsyncStorage.getItem("token");

                if (!token) {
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
                console.log("Error obteniendo usuario", error);
            } finally {
                setLoading(false);
            }
        };

        obtenerUsuario();
    }, []);

    return { usuario, loading };
}