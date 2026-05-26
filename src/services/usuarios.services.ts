import api from "../api/axios";

//registrar nuevo usuario
export const registrarUsuario = async (data: {
    fullName: string;
    telefono: number;
    password: string;
    rol: string;
}) => {
    return await api.post("/cuentas/auth/registro", data);
};

//loguear usuario
export const loginUsuario = async (data: {
    telefono: string;
    password: string;
}) => {
    return await api.post("/cuentas/auth/login", data);
};

//obtener cuenta por id
export const obtenerCuentaPorId = async (id: string) => {
    return await api.get(`/cuentas/obtener/cuenta/${id}`);
};

//obtener todas las cuentas 
export const obtenerCuentas = async () => {
    return await api.get("/cuentas/obtener/cuentas");
};

//cambiar contraseña 
export const actualizarContrasena = async (
    id: string,
    password: string
) => {
    return await api.patch(`/cuentas/actualizar/cuenta/${id}`, {
        password: password,
    });
};

//eliminar cuenta
export const eliminarCuentaPorId = async (id: string) => {
    return await api.delete(`/cuentas/eliminar/cuenta/${id}`);
};



