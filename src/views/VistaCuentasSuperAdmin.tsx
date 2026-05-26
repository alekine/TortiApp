import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Alert
} from "react-native";
import { useEffect, useState } from "react";
import AppLayout from "../componentes/layout";
import { styles } from "../styles/vistaCuentasSuperAdmin";
import {
    obtenerCuentas,
    actualizarContrasena,
    eliminarCuentaPorId
} from "../services/usuarios.services";

interface Usuario {
    _id: string;
    fullName: string;
    telefono: number;
    rol: string;
}

export default function VistaUsuarios() {

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [usuarioEditando, setUsuarioEditando] = useState<string | null>(null);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const cargarUsuarios = async () => {
        try {
            const res = await obtenerCuentas();
            setUsuarios(res.data);
        } catch (error) {
            console.log("Error cargando usuarios", error);
        }
    };

    // 🔐 CAMBIAR CONTRASEÑA
    const handleCambiarPassword = (id: string) => {

        if (!password || !confirmPassword) {
            return Alert.alert("Error", "Completa los campos");
        }

        if (password !== confirmPassword) {
            return Alert.alert("Error", "Las contraseñas no coinciden");
        }

        Alert.alert(
            "Confirmar",
            "¿Cambiar contraseña?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Confirmar",
                    onPress: async () => {
                        try {
                            await actualizarContrasena(id, password);
                            Alert.alert("Éxito", "Contraseña actualizada");
                            setUsuarioEditando(null);
                            setPassword("");
                            setConfirmPassword("");
                        } catch (error) {
                            Alert.alert("Error", "No se pudo actualizar");
                        }
                    }
                }
            ]
        );
    };

    // 🗑 ELIMINAR CUENTA
    const handleEliminar = (id: string) => {

        Alert.alert(
            "Eliminar",
            "¿Seguro que deseas eliminar esta cuenta?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await eliminarCuentaPorId(id);
                            Alert.alert("Eliminado", "Cuenta eliminada");
                            cargarUsuarios();
                        } catch (error) {
                            Alert.alert("Error", "No se pudo eliminar");
                        }
                    }
                }
            ]
        );
    };

    return (

        <AppLayout>

            <ScrollView contentContainerStyle={styles.container}>

                <Text style={styles.title}>Gestión de cuentas</Text>

                {usuarios.map((user) => (

                    <View key={user._id} style={styles.card}>

                        <View style={styles.infoContainer}>
                            <Text style={styles.nombre}>{user.fullName}</Text>
                            <Text>Tel: {user.telefono}</Text>
                            <Text>Rol: {user.rol}</Text>
                        </View>

                        {/* BOTONES */}
                        <View style={styles.buttons}>

                            <TouchableOpacity
                                style={styles.btnPassword}
                                onPress={() => setUsuarioEditando(user._id)}
                            >
                                <Text style={styles.btnText}>🔒 Cambiar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.btnDelete}
                                onPress={() => handleEliminar(user._id)}
                            >
                                <Text style={styles.btnText}>🗑 Eliminar</Text>
                            </TouchableOpacity>

                        </View>

                        {/* FORM CAMBIO PASSWORD */}
                        {usuarioEditando === user._id && (

                            <View style={styles.passwordBox}>

                                <TextInput
                                    placeholder="Nueva contraseña"
                                    secureTextEntry
                                    style={styles.input}
                                    value={password}
                                    onChangeText={setPassword}
                                />

                                <TextInput
                                    placeholder="Confirmar contraseña"
                                    secureTextEntry
                                    style={styles.input}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                />

                                <TouchableOpacity
                                    style={styles.btnConfirm}
                                    onPress={() => handleCambiarPassword(user._id)}
                                >
                                    <Text style={styles.btnText}>Guardar</Text>
                                </TouchableOpacity>

                            </View>

                        )}

                    </View>

                ))}

            </ScrollView>

        </AppLayout>

    );
}