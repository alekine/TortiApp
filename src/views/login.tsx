import { View, Text, TextInput, TouchableOpacity, Image, Alert } from "react-native";
import { styles } from "../styles/login";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { loginUsuario } from "../services/usuarios.services";

export default function LoginScreen() {

    const navigation = useNavigation();
    const { login } = useAuth();

    const [telefono, setTelefono] = useState("");
    const [password, setPassword] = useState("");
    const [loadingLogin, setLoadingLogin] = useState(false);

    const handleLogin = async () => {

        if (!telefono || !password) {
            Alert.alert("Error", "Completa todos los campos");
            return;
        }

        try {
            setLoadingLogin(true);

            const response = await loginUsuario({
                telefono,
                password,
            });

            const { access } = response.data;

            await login(access);

            // No hacemos navigation.replace
            // El AppNavigator detecta el rol automáticamente

        } catch (error: any) {
            Alert.alert(
                "Error",
                error?.response?.data?.msg || "Error al iniciar sesión"
            );
        } finally {
            setLoadingLogin(false);
        }
    };

    return (
        <View style={styles.container}>

            <View style={styles.logoContainer}>
                <Image source={require("../../assets/tortilla.png")} style={styles.logo} />
                <Image source={require("../../assets/maseca.png")} style={styles.logo} />
                <Image source={require("../../assets/tortilla.png")} style={styles.logo} />
            </View>

            <Text style={styles.title}>Tortillería “Martinez”</Text>
            <Text style={styles.subtitle}>Deliciosas, suaves y calientes.</Text>

            <View style={styles.card}>

                <Text style={styles.welcome}>Bienvenido</Text>

                <Text style={styles.label}>Teléfono</Text>
                <TextInput
                    style={styles.input}
                    keyboardType="phone-pad"
                    value={telefono}
                    onChangeText={setTelefono}
                />

                <Text style={styles.label}>Tu contraseña</Text>
                <TextInput
                    style={styles.input}
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleLogin}
                    disabled={loadingLogin}
                >
                    <Text style={styles.buttonText}>
                        {loadingLogin ? "Cargando..." : "Iniciar Sesión"}
                    </Text>
                </TouchableOpacity>

                <Text style={styles.registerText}>
                    ¿No tienes cuenta?{" "}
                    <Text
                        style={styles.registerLink}
                        onPress={() => navigation.navigate("CrearCuenta" as never)}
                    >
                        Crear cuenta
                    </Text>
                </Text>

            </View>

        </View>
    );
}