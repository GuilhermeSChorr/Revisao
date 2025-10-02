import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabaseSync("treinos.db");
export default function Home() {
  return (
    <SafeAreaView style={estilos.areaSegura}>
      <Text style={estilos.treinos}>App de Treinos</Text>
      <Link href="/treinos" asChild>
        <Button title="Ir para Treinos" />
      </Link>
    </SafeAreaView>
  );
}


const estilos = StyleSheet.create({
  areaSegura: { 
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  treinos: {
    fontSize: 22,
    marginBottom: 20 
  },
});
  