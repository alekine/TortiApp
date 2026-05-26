import { View, Text, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { styles } from "../styles/historialPedidos";
import { useAuth } from "../context/AuthContext";
import { obtenerPedidosCliente } from "../services/pedidos.services";

interface Pedido {
    _id: string;
    cantidadTortilla: number;
    tamanoTortilla: string;
    tipoEntrega: string;
    direccion: string;
    horaEntrega: string;
    estadoPedido: string;
    createdAt: string;
}

export default function HistorialPedidos() {

    const { usuario, loading } = useAuth();
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [loadingPedidos, setLoadingPedidos] = useState(false);

    useEffect(() => {
        if (usuario?._id) {
            cargarPedidos();
        }
    }, [usuario]);

    const cargarPedidos = async () => {
        try {
            setLoadingPedidos(true);

            const response = await obtenerPedidosCliente(usuario!._id);

            setPedidos(response.data);

        } catch (error) {
            console.log("Error obteniendo pedidos", error);
        } finally {
            setLoadingPedidos(false);
        }
    };

    const colorEstado = (estado: string) => {
        if (estado === "pendiente") return styles.estadoPendiente;
        if (estado === "listo") return styles.estadoListo;
        if (estado === "en envio") return styles.estadoEnvio;
        return {};
    };

    const formatearFecha = (fecha: string) => {
        const date = new Date(fecha);

        return date.toLocaleDateString("es-MX", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    if (loading || loadingPedidos) {
        return (
            <Text style={{ color: "#000" }}>Cargando pedidos...</Text>
        );
    }

    return (
        <ScrollView>

            <View style={styles.card}>

                <Text style={styles.cardTitulo}>
                    Tus pedidos
                </Text>

                {pedidos.length === 0 && (
                    <Text style={{ marginTop: 10 }}>
                        No tienes pedidos aún.
                    </Text>
                )}

                {pedidos.map((pedido) => (

                    <View key={pedido._id} style={styles.pedidoItem}>

                        <Text style={styles.fecha}>
                            {formatearFecha(pedido.createdAt)}
                        </Text>

                        <Text style={styles.tituloPedido}>
                            {pedido.cantidadTortilla} KG de Tortilla {pedido.tamanoTortilla}
                        </Text>

                        <Text style={styles.info}>
                            🚚 {pedido.tipoEntrega === "domicilio"
                                ? "Entrega a domicilio"
                                : "Recoger en tienda"}
                        </Text>

                        {pedido.tipoEntrega === "domicilio" && pedido.direccion && (
                            <Text style={styles.info}>
                                📍 {pedido.direccion}
                            </Text>
                        )}

                        <Text style={styles.info}>
                            ⏰ Entrega: {pedido.horaEntrega}
                        </Text>

                        <View style={styles.estadoContainer}>
                            <Text style={[styles.estado, colorEstado(pedido.estadoPedido)]}>
                                {pedido.estadoPedido}
                            </Text>
                        </View>

                    </View>

                ))}

            </View>

        </ScrollView>
    );
}