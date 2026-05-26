import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    ScrollView,
    Platform,
} from "react-native";

import { useState } from "react";
import { styles } from "../styles/crearCuenta";
import { useNavigation } from "@react-navigation/native";
import { registrarUsuario } from "../services/usuarios.services";

export default function CrearCuenta() {

    const navigation = useNavigation();

    const [fullName, setFullName] = useState("");
    const [telefono, setTelefono] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [cargando, setCargando] = useState(false);

    const confirmarRegistro = () => {
        if (Platform.OS === "web") {
            const confirmar = window.confirm("¿Deseas crear tu cuenta?");
            if (confirmar) {
                registrar();
            }
        } else {
            Alert.alert(
                "Confirmación",
                "¿Deseas crear tu cuenta?",
                [
                    { text: "Cancelar", style: "cancel" },
                    { text: "Confirmar", onPress: registrar },
                ]
            );
        }
    };

    const registrar = async () => {

        if (!fullName || !telefono || !password || !confirmPassword) {
            Alert.alert("Error", "Todos los campos son obligatorios");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Error", "Las contraseñas no coinciden");
            return;
        }

        try {
            setCargando(true);

            await registrarUsuario({
                fullName,
                telefono: Number(telefono),
                password,
                rol: "usuario",
            });

            Alert.alert("Éxito", "Cuenta creada correctamente");
            navigation.goBack();

        } catch (error: any) {
            Alert.alert(
                "Error",
                error?.response?.data?.msg || "No se pudo registrar"
            );
        } finally {
            setCargando(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.back}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Crear cuenta</Text>
            </View>

            <View style={styles.titleContainer}>
                <Text style={styles.title}>¿Cuál es tu información?</Text>
                <Text style={styles.subtitle}>
                    Completa los campos para comenzar
                </Text>
            </View>

            <View style={styles.card}>

                <Text style={styles.label}>Nombre Completo*</Text>
                <TextInput
                    style={styles.input}
                    value={fullName}
                    onChangeText={setFullName}
                />

                <Text style={styles.label}>Teléfono*</Text>
                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                    value={telefono}
                    onChangeText={setTelefono}
                />

                <Text style={styles.label}>Contraseña*</Text>
                <TextInput
                    style={styles.input}
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <Text style={styles.label}>Confirmar Contraseña*</Text>
                <TextInput
                    style={styles.input}
                    secureTextEntry
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={confirmarRegistro}
                    disabled={cargando}
                >
                    <Text style={styles.buttonText}>
                        {cargando ? "Creando..." : "Finalizar"}
                    </Text>
                </TouchableOpacity>

            </View>

        </ScrollView>
    );
}