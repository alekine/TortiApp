import { View, Text, TouchableOpacity } from "react-native";
import AppLayout from "../componentes/layout";
import { styles } from "../styles/vistaSuperAdmin";
import { useNavigation } from "@react-navigation/native";

export default function VistaSuperAdmin() {

    const navigation = useNavigation();

    return (

        <AppLayout>

            <View style={styles.container}>

                <Text style={styles.title}>
                    Panel SuperAdmin
                </Text>

                <Text style={styles.subtitle}>
                    Gestiona la aplicación
                </Text>

                {/* GESTIÓN PEDIDOS */}
                <TouchableOpacity
                    style={[styles.card, styles.pedidos]}
                    onPress={() => navigation.navigate("vistaPedidosSuperAdmin" as never)}
                >
                    <Text style={styles.cardTitle}>📦 Gestión de pedidos</Text>
                    <Text style={styles.cardDesc}>
                        Ver, actualizar y eliminar pedidos
                    </Text>
                </TouchableOpacity>

                {/* GESTIÓN CUENTAS */}
                <TouchableOpacity
                    style={[styles.card, styles.cuentas]}
                    onPress={() => navigation.navigate("vistaCuentasSuperAdmin" as never)}
                >
                    <Text style={styles.cardTitle}>👤 Gestión de cuentas</Text>
                    <Text style={styles.cardDesc}>
                        Administrar usuarios y contraseñas
                    </Text>
                </TouchableOpacity>

            </View>

        </AppLayout>

    );
}