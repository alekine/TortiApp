import api from "../api/axios";

//crear pedido
export const crearPedido = async (data: any) => {
    return await api.post("/pedidos/agregar/pedido", data);
};

//obtener pedidos del cliente
export const obtenerPedidosCliente = async (idCliente: string) => {
    return await api.get(`/pedidos/obtener/pedido/cliente/${idCliente}`);
};

//obtener los pedidos del dia (admin)
export const obtenerPedidosHoy = async () => {
    return await api.get("/pedidos/obtener/pedidos");
};

//actualizar el estado del pedido (admin)
export const actualizarEstadoPedido = async (
    id: string,
    estado: string
) => {
    return await api.patch(`/pedidos/actualizar/pedido/${id}`, {
        estadoPedido: estado,
    });
};

// eliminar un pedido
export const eliminarPedidoPorId = async (id: string) => {
    return await api.delete(`/pedidos/delet/pedido/${id}`);
};

//obtener los pedidos anteriores (admin)
export const obtenerPedidosAnteriores = async () => {
    return await api.get("/pedidos/obtener/pedidos/anteriores");
};