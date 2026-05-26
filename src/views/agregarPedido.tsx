import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    Alert,
    Platform,
    ScrollView,
} from "react-native";

import { useEffect, useState } from "react";
import * as Location from "expo-location";
import DateTimePicker from "@react-native-community/datetimepicker";
import { styles } from "../styles/agregarPedido";
import AppLayout from "../componentes/layout";
import { useUsuario } from "../hooks/useUsuario";
import HistorialPedidos from "../componentes/historialPedidos";
import { crearPedido } from "../services/pedidos.services";

interface Ubicacion {
    lat: number;
    lng: number;
}

export default function AgregarPedido() {

    const { usuario, loading } = useUsuario();

    const [vista, setVista] = useState<"pedido" | "historial">("pedido");

    const [kilos, setKilos] = useState(1);
    const [tamano, setTamano] = useState<"Chica" | "Grande">("Chica");
    const [tipoEntrega, setTipoEntrega] = useState<"tienda" | "domicilio">("domicilio");
    const [modoUbicacion, setModoUbicacion] = useState<"mi" | "otra">("mi");
    const [direccionExtra, setDireccionExtra] = useState("");
    const [ubicacion, setUbicacion] = useState<Ubicacion | null>(null);
    const [hora, setHora] = useState(new Date());
    const [mostrarPicker, setMostrarPicker] = useState(false);
    const [enviando, setEnviando] = useState(false);

    const PRECIO_KILO = 26;
    const total = kilos * PRECIO_KILO;

    useEffect(() => {
        (async () => {
            try {
                const { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== "granted") return;

                const loc = await Location.getCurrentPositionAsync({});
                setUbicacion({
                    lat: loc.coords.latitude,
                    lng: loc.coords.longitude,
                });
            } catch (error) {
                console.log("Error GPS:", error);
            }
        })();
    }, []);

    const formatearHora = (date: Date) => {
        return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const confirmarPedido = () => {
        if (Platform.OS === "web") {
            const confirmar = window.confirm(
                `¿Desea confirmar su pedido?\n\nTotal a pagar: $${total} MXN`
            );

            if (confirmar) {
                enviarPedido();
            }
        } else {
            Alert.alert(
                "¿Desea confirmar su pedido?",
                `Total a pagar: $${total} MXN`,
                [
                    { text: "Cancelar", style: "cancel" },
                    { text: "Confirmar", onPress: enviarPedido },
                ]
            );
        }
    };

    const limpiarFormulario = () => {
        setKilos(1);
        setTamano("Chica");
        setTipoEntrega("domicilio");
        setModoUbicacion("mi");
        setDireccionExtra("");
        setHora(new Date());
    };

    const enviarPedido = async () => {
        try {
            setEnviando(true);

            if (!usuario) {
                Alert.alert("Error", "Usuario no autenticado");
                return;
            }

            if (tipoEntrega === "domicilio" && modoUbicacion === "otra" && !direccionExtra) {
                Alert.alert("Error", "Escribe una dirección");
                return;
            }

            const pedido = {
                idCliente: usuario._id,
                telefono: usuario.telefono,
                nombreCliente: usuario.fullName,
                cantidadTortilla: kilos,
                tamanoTortilla: tamano,
                tipoEntrega,
                direccion:
                    tipoEntrega === "tienda"
                        ? "Entrega en tienda"
                        : modoUbicacion === "mi"
                            ? usuario.direccion
                            : direccionExtra,
                horaEntrega: formatearHora(hora),
                ubicacion:
                    tipoEntrega === "domicilio" && modoUbicacion === "mi"
                        ? ubicacion
                        : null,
                total,
                estadoPedido: "pendiente",
            };

            await crearPedido(pedido);

            Alert.alert("Éxito", "Pedido guardado correctamente");
            limpiarFormulario();

        } catch (error: any) {
            console.log("Error pedido:", error?.response?.data || error.message);
            Alert.alert("Error", "No se pudo guardar el pedido");
        } finally {
            setEnviando(false);
        }
    };

    if (loading) {
        return (
            <AppLayout>
                <Text style={{ color: "#fff" }}>Cargando...</Text>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <ScrollView contentContainerStyle={styles.container}>

                <View style={styles.topButtonsContainer}>
                    <TouchableOpacity
                        style={[
                            styles.btnRealizar,
                            vista === "pedido" && styles.activeTopButton
                        ]}
                        onPress={() => setVista("pedido")}
                    >
                        <Text style={styles.btnText}>Realizar pedido</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.btnHistorial,
                            vista === "historial" && styles.activeTopButton
                        ]}
                        onPress={() => setVista("historial")}
                    >
                        <Text style={styles.btnText}>Historial pedidos</Text>
                    </TouchableOpacity>
                </View>

                {vista === "historial" ? (

                    <HistorialPedidos />

                ) : (

                    <>
                        <Text style={styles.title}>Realiza tu pedido</Text>

                        <View style={styles.card}>
                            <Text style={styles.label}>Kilogramos</Text>

                            <View style={styles.counter}>
                                <TouchableOpacity onPress={() => setKilos(Math.max(1, kilos - 1))}>
                                    <Text style={styles.counterBtn}>-</Text>
                                </TouchableOpacity>

                                <Text style={styles.kilos}>{kilos}</Text>

                                <TouchableOpacity onPress={() => setKilos(kilos + 1)}>
                                    <Text style={styles.counterBtn}>+</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.label}>Tamaño</Text>

                            <View style={styles.row}>
                                {["Chica", "Grande"].map((t) => (
                                    <TouchableOpacity
                                        key={t}
                                        style={[
                                            styles.optionRow,
                                            tamano === t && styles.active,
                                        ]}
                                        onPress={() => setTamano(t as any)}
                                    >
                                        <Text style={styles.optionText}>{t}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.label}>Entrega</Text>

                            <TouchableOpacity
                                style={[
                                    styles.optionVertical,
                                    tipoEntrega === "tienda" && styles.active,
                                ]}
                                onPress={() => setTipoEntrega("tienda")}
                            >
                                <Text style={styles.optionText}>Recoger en tienda</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.optionVertical,
                                    tipoEntrega === "domicilio" && styles.active,
                                ]}
                                onPress={() => setTipoEntrega("domicilio")}
                            >
                                <Text style={styles.optionText}>Entrega a domicilio</Text>
                            </TouchableOpacity>

                            {tipoEntrega === "domicilio" && (
                                <>
                                    <View style={styles.row}>
                                        <TouchableOpacity
                                            style={[
                                                styles.optionRow,
                                                modoUbicacion === "mi" && styles.active,
                                            ]}
                                            onPress={() => setModoUbicacion("mi")}
                                        >
                                            <Text style={styles.optionText}>Mi ubicación</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[
                                                styles.optionRow,
                                                modoUbicacion === "otra" && styles.active,
                                            ]}
                                            onPress={() => setModoUbicacion("otra")}
                                        >
                                            <Text style={styles.optionText}>Otra ubicación</Text>
                                        </TouchableOpacity>
                                    </View>

                                    {modoUbicacion === "otra" && (
                                        <TextInput
                                            placeholder="Escribe Tu Ejido, Calle Y N° De Casa"
                                            style={styles.input}
                                            value={direccionExtra}
                                            onChangeText={setDireccionExtra}
                                        />
                                    )}
                                </>
                            )}
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.label}>Hora de entrega</Text>

                            <TouchableOpacity
                                style={styles.timeBtn}
                                onPress={() => setMostrarPicker(true)}
                            >
                                <Text>{formatearHora(hora)}</Text>
                            </TouchableOpacity>

                            {mostrarPicker && Platform.OS !== "web" && (
                                <DateTimePicker
                                    value={hora}
                                    mode="time"
                                    display="default"
                                    onChange={(event, selectedDate) => {
                                        setMostrarPicker(false);
                                        if (selectedDate) {
                                            const h = selectedDate.getHours();
                                            if (h >= 6 && h <= 18) {
                                                setHora(selectedDate);
                                            } else {
                                                Alert.alert("Horario inválido", "Solo de 6 AM a 6 PM");
                                            }
                                        }
                                    }}
                                />
                            )}
                        </View>

                        <TouchableOpacity
                            style={styles.sendBtn}
                            onPress={confirmarPedido}
                            disabled={enviando}
                        >
                            <Text style={styles.sendText}>
                                {enviando ? "Enviando..." : "Enviar Pedido"}
                            </Text>
                        </TouchableOpacity>
                    </>
                )}

            </ScrollView>
        </AppLayout>
    );
}