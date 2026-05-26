import { View, Image, Text, TouchableOpacity } from "react-native";
import { ReactNode } from "react";
import styles from "../styles/layout";
import { useAuth } from "../context/AuthContext";

export default function AppLayout({ children }: { children: ReactNode }) {

    const { logout, usuario } = useAuth();

    return (
        <View style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>

                <View style={styles.left}>
                    <Image
                        source={require("../../assets/tortilla.png")}
                        style={styles.logo}
                    />
                    <View>
                        <Text style={styles.title}>
                            Tortillería “Martínez”
                        </Text>
                        <Text style={styles.subtitle}>
                            Deliciosas, suaves y calientes
                        </Text>
                    </View>
                </View>

                <View style={styles.right}>

                    {/* Mostrar rol opcional */}
                    {usuario && (
                        <Text style={styles.rol}>
                            {usuario.rol}
                        </Text>
                    )}

                    {/* BOTÓN CERRAR SESIÓN */}
                    <TouchableOpacity
                        style={styles.logoutBtn}
                        onPress={logout}
                    >
                        <Text style={styles.logoutText}>
                            Salir
                        </Text>
                    </TouchableOpacity>

                </View>

            </View>

            {/* CONTENIDO */}
            <View style={styles.content}>
                {children}
            </View>

        </View>
    );
}