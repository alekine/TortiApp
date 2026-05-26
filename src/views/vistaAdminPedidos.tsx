import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Linking,
    Pressable
} from "react-native";

import { useEffect, useState } from "react";
import AppLayout from "../componentes/layout";
import { styles } from "../styles/vistaAdminPedidos";
import { obtenerPedidosHoy, actualizarEstadoPedido } from "../services/pedidos.services";

interface Pedido {
    _id: string
    nombreCliente: string
    cantidadTortilla: number
    tamanoTortilla: string
    tipoEntrega: string
    direccion: string
    horaEntrega: string
    estadoPedido: string
    telefono: string
    ubicacion?: {
        lat: number
        lng: number
    }
}

export default function AdminPedidos() {

    const [pedidos, setPedidos] = useState<Pedido[]>([])
    const [filtro, setFiltro] = useState("todos")
    const [ordenAsc, setOrdenAsc] = useState(true)
    const [menuAbierto, setMenuAbierto] = useState<string | null>(null)

    useEffect(() => {
        cargarPedidos()
    }, [])

    const cargarPedidos = async () => {
        try {
            const res = await obtenerPedidosHoy()
            setPedidos(res.data)
        } catch (error) {
            console.log("Error obteniendo pedidos", error)
        }
    }

    const cambiarEstado = async (id: string, estado: string) => {
        try {
            await actualizarEstadoPedido(id, estado)
            await cargarPedidos()
            setMenuAbierto(null)
        } catch (error) {
            console.log(error)
        }
    }

    const abrirMapa = (lat: number, lng: number) => {
        const url = `https://www.google.com/maps?q=${lat},${lng}`
        Linking.openURL(url)
    }

    const obtenerEntrega = (pedido: Pedido) => {
        if (pedido.tipoEntrega === "tienda") return "Entrega en tienda"
        if (pedido.direccion && pedido.direccion !== "Entrega en tienda") return pedido.direccion
        return "Entrega a domicilio"
    }

    const convertirHora = (hora: string) => {
        const match = hora.match(/(\d+):(\d+)\s*(a\.m\.|p\.m\.)/i);
        if (!match) return 0;

        let h = parseInt(match[1]);
        let m = parseInt(match[2]);
        const periodo = match[3].toLowerCase();

        if (periodo === "p.m." && h !== 12) h += 12;
        if (periodo === "a.m." && h === 12) h = 0;

        return h * 60 + m;
    };

    let pedidosFiltrados = pedidos.filter(p => {
        if (filtro === "todos") return true
        return p.estadoPedido === filtro
    })

    pedidosFiltrados.sort((a, b) => {
        const horaA = convertirHora(a.horaEntrega);
        const horaB = convertirHora(b.horaEntrega);
        return ordenAsc ? horaA - horaB : horaB - horaA;
    });

    return (

        <AppLayout>

            <ScrollView contentContainerStyle={styles.container}>

                <View style={styles.card}>

                    <View style={styles.filtros}>
                        <TouchableOpacity style={[styles.btnFiltro, styles.todos]} onPress={() => setFiltro("todos")}>
                            <Text>Todos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.btnFiltro, styles.listos]} onPress={() => setFiltro("listo")}>
                            <Text>Listos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.btnFiltro, styles.pendientes]} onPress={() => setFiltro("pendiente")}>
                            <Text>Pendientes</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.btnFiltro, styles.envio]} onPress={() => setFiltro("en envio")}>
                            <Text>En envío</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.tituloRow}>
                        <Text style={styles.titulo}>Pedidos</Text>

                        <TouchableOpacity
                            style={styles.btnOrden}
                            onPress={() => setOrdenAsc(prev => !prev)}
                        >
                            <Text>↓↑</Text>
                        </TouchableOpacity>
                    </View>

                    {pedidosFiltrados.map((pedido) => (

                        <Pressable
                            key={pedido._id}
                            onPress={() => setMenuAbierto(null)}
                        >

                            <View style={styles.pedidoCard}>

                                <View style={styles.rowTop}>

                                    <Text style={styles.kilos}>
                                        {pedido.cantidadTortilla} KG de Tortilla {pedido.tamanoTortilla}
                                    </Text>

                                    <TouchableOpacity
                                        onPress={(e) => {
                                            e.stopPropagation()
                                            setMenuAbierto(menuAbierto === pedido._id ? null : pedido._id)
                                        }}
                                    >
                                        <Text style={styles.menu}>⋮</Text>
                                    </TouchableOpacity>

                                </View>

                                <Text style={styles.info}>👤 {pedido.nombreCliente}</Text>
                                <Text style={styles.info}>📍 {obtenerEntrega(pedido)}</Text>
                                <Text style={styles.info}>⏰ {pedido.horaEntrega}</Text>
                                <Text style={styles.info}>📞 {pedido.telefono}</Text>

                                <View style={styles.rowBottom}>

                                    <Text style={[
                                        styles.estado,
                                        pedido.estadoPedido === "pendiente" && styles.estadoPendiente,
                                        pedido.estadoPedido === "listo" && styles.estadoListo,
                                        pedido.estadoPedido === "en envio" && styles.estadoEnvio
                                    ]}>
                                        {pedido.estadoPedido}
                                    </Text>

                                    {pedido.ubicacion && (
                                        <TouchableOpacity
                                            style={styles.btnMapa}
                                            onPress={() => abrirMapa(
                                                pedido.ubicacion!.lat,
                                                pedido.ubicacion!.lng
                                            )}
                                        >
                                            <Text style={styles.txtMapa}>📍Ver ubicación</Text>
                                        </TouchableOpacity>
                                    )}

                                </View>

                                {menuAbierto === pedido._id && (

                                    <View style={styles.menuOpciones}>

                                        <TouchableOpacity
                                            style={styles.menuItem}
                                            onPress={() => cambiarEstado(pedido._id, "pendiente")}
                                        >
                                            <Text>Pendiente</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={styles.menuItem}
                                            onPress={() => cambiarEstado(pedido._id, "en envio")}
                                        >
                                            <Text>En envío</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={styles.menuItem}
                                            onPress={() => cambiarEstado(pedido._id, "listo")}
                                        >
                                            <Text>Listo</Text>
                                        </TouchableOpacity>

                                    </View>

                                )}

                            </View>

                        </Pressable>

                    ))}

                </View>

            </ScrollView>

        </AppLayout>

    )
}