import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Linking,
    Alert
} from "react-native";

import { useEffect, useState } from "react";
import AppLayout from "../componentes/layout";
import { styles } from "../styles/vistaPedidosSuperAdmin";

import {
    obtenerPedidosHoy,
    obtenerPedidosAnteriores,
    eliminarPedidoPorId
} from "../services/pedidos.services";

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

export default function VistaSuperAdminPedidos() {

    const [pedidos, setPedidos] = useState<Pedido[]>([])
    const [tipo, setTipo] = useState<"hoy" | "anteriores">("hoy")

    const [seleccionados, setSeleccionados] = useState<string[]>([])
    const [modoSeleccion, setModoSeleccion] = useState(false)

    useEffect(() => {
        cargarPedidos()
    }, [tipo])

    const cargarPedidos = async () => {
        try {
            const res = tipo === "hoy"
                ? await obtenerPedidosHoy()
                : await obtenerPedidosAnteriores()

            setPedidos(res.data)
            setSeleccionados([])
            setModoSeleccion(false)

        } catch (error) {
            console.log("Error cargando pedidos", error)
        }
    }

    // const abrirMapa = (lat: number, lng: number) => {
    //     const url = `https://www.google.com/maps?q=${lat},${lng}`
    //     Linking.openURL(url)
    // }

    const obtenerEntrega = (pedido: Pedido) => {
        if (pedido.tipoEntrega === "tienda") return "Entrega en tienda"
        if (pedido.direccion && pedido.direccion !== "Entrega en tienda") return pedido.direccion
        return "Entrega a domicilio"
    }

    // 🔥 SELECCION
    const toggleSeleccion = (id: string) => {
        setSeleccionados(prev =>
            prev.includes(id)
                ? prev.filter(i => i !== id)
                : [...prev, id]
        )
    }

    const handleLongPress = (id: string) => {
        setModoSeleccion(true)
        toggleSeleccion(id)
    }

    const handlePress = (id: string) => {
        if (modoSeleccion) {
            toggleSeleccion(id)
        }
    }

    const seleccionarTodos = () => {
        if (seleccionados.length === pedidos.length) {
            setSeleccionados([])
        } else {
            setSeleccionados(pedidos.map(p => p._id))
        }
    }

    const eliminarSeleccionados = () => {

        if (seleccionados.length === 0) {
            return Alert.alert("Error", "No hay pedidos seleccionados")
        }

        Alert.alert(
            "Eliminar",
            `¿Eliminar ${seleccionados.length} pedidos?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: async () => {

                        try {

                            for (const id of seleccionados) {
                                await eliminarPedidoPorId(id)
                            }

                            Alert.alert("Éxito", "Pedidos eliminados")
                            cargarPedidos()

                        } catch (error) {
                            Alert.alert("Error", "No se pudieron eliminar")
                        }

                    }
                }
            ]
        )
    }

    return (

        <AppLayout>

            <ScrollView contentContainerStyle={styles.container}>

                <View style={styles.card}>

                    {/* 🔥 FILTRO */}
                    <View style={styles.filtros}>

                        <TouchableOpacity
                            style={[styles.btnFiltro, tipo === "hoy" && styles.activo]}
                            onPress={() => setTipo("hoy")}
                        >
                            <Text>Hoy</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.btnFiltro, tipo === "anteriores" && styles.activo]}
                            onPress={() => setTipo("anteriores")}
                        >
                            <Text>Anteriores</Text>
                        </TouchableOpacity>

                    </View>

                    {/* 🔥 ACCIONES */}
                    {modoSeleccion && (
                        <View style={styles.acciones}>

                            <TouchableOpacity
                                style={styles.btnSelectAll}
                                onPress={seleccionarTodos}
                            >
                                <Text>Seleccionar todo</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.btnDelete}
                                onPress={eliminarSeleccionados}
                            >
                                <Text style={{ color: "#fff" }}>Eliminar</Text>
                            </TouchableOpacity>

                        </View>
                    )}

                    <Text style={styles.titulo}>Pedidos</Text>

                    {/* 🔥 LISTA */}
                    {pedidos.map((pedido) => {

                        const seleccionado = seleccionados.includes(pedido._id)

                        return (

                            <TouchableOpacity
                                key={pedido._id}
                                style={[
                                    styles.pedidoCard,
                                    seleccionado && styles.seleccionado
                                ]}
                                onLongPress={() => handleLongPress(pedido._id)}
                                onPress={() => handlePress(pedido._id)}
                            >

                                {/* 🔥 CHECKBOX */}
                                {modoSeleccion && (
                                    <View style={[
                                        styles.checkbox,
                                        seleccionado && styles.checkboxActivo
                                    ]}>
                                        {seleccionado && (
                                            <Text style={styles.check}>✓</Text>
                                        )}
                                    </View>
                                )}

                                <Text style={styles.kilos}>
                                    {pedido.cantidadTortilla} KG de Tortilla {pedido.tamanoTortilla}
                                </Text>

                                <Text style={styles.info}>
                                    👤 {pedido.nombreCliente}
                                </Text>

                                <Text style={styles.info}>
                                    📍 {obtenerEntrega(pedido)}
                                </Text>

                                <Text style={styles.info}>
                                    ⏰ {pedido.horaEntrega}
                                </Text>

                                <Text style={styles.info}>
                                    📞 {pedido.telefono}
                                </Text>

                                {/* {pedido.ubicacion && (
                                    // <TouchableOpacity
                                    //     style={styles.btnMapa}
                                    //     onPress={() => abrirMapa(
                                    //         pedido.ubicacion!.lat,
                                    //         pedido.ubicacion!.lng
                                    //     )}
                                    // >
                                    //     <Text style={styles.txtMapa}>
                                    //         📍 Ver ubicación
                                    //     </Text>
                                    // </TouchableOpacity>
                                )} */}

                            </TouchableOpacity>

                        )

                    })}

                </View>

            </ScrollView>

        </AppLayout>

    )
}