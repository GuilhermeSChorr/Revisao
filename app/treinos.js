import { View, Text, Button, StyleSheet, FlatList, TextInput } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { db, initDb } from "../data/db";

initDb();

function getTreinos(){
  return db.getAllSync('SELECT * FROM treinos');
}

function insertTreinos(nome){
  db.runSync('INSERT INTO treinos (atividade, duracaoMin, categoria ) VALUES (?, ?, ?)', [nome]);
}

function deleteTreinos(id) {
  db.runSync('DELETE FROM treinos WHERE id = ?', [id]);
}

export default function sqlite() {
  const [atividade, setAtividade] = useState("");
  const [duracaoMin, setDuracaoMin] = useState("");
  const [categoria, setCategoria] = useState("");
  const [treinos, setTreinos] = useState([]);

  function salvarTarefa() {
    const nome = atividade.trim();
    if (!nome) return;
    insertTreinos(nome);
    setAtividade("");
  }

  function carregarTreinos() {
    setTreinos(getTreinos());
  }

  function excluirTreinos(id) {
    deleteTreinos(id);
    carregarTreinos();
  }

return (
    <SafeAreaView style={estilos.container}>
        <Text style={estilos.titulo}>Treinos</Text>

        <View style={estilos.linhaEntrada}>
            <TextInput
                value={atividade}
                onChangeText={setAtividade}
                placeholder="Atividade (ex: Corrida)"
                style={estilos.campoTexto}
            />
        </View>
        <View style={estilos.linhaEntrada}>
            <TextInput
                value={duracaoMin}
                onChangeText={setDuracaoMin}
                placeholder="Duração (min)"
                keyboardType="numeric"
                style={estilos.campoTexto}
            />
        </View>
        <View style={estilos.linhaEntrada}>
            <TextInput
                value={categoria}
                onChangeText={setCategoria}
                placeholder="Categoria (ex: Cardio)"
                style={estilos.campoTexto}
            />
        </View>
        <Button title="Salvar" onPress={() => {
            if (!atividade.trim() || !duracaoMin.trim() || !categoria.trim()) return;
            db.runSync(
                'INSERT INTO treinos (atividade, duracaoMin, categoria) VALUES (?, ?, ?)',
                [atividade, Number(duracaoMin), categoria]
            );
            setAtividade("");
            setDuracaoMin("");
            setCategoria("");
            carregarTreinos();
        }} />

        <Button title="Carregar treinos" onPress={carregarTreinos} />

        <FlatList
            data={treinos}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
                <View style={estilos.itemLinha}>
                    <Text style={estilos.textoItem}>
                        - {item.atividade} | {item.duracaoMin} min | {item.categoria}
                    </Text>
                    <Button title="x" color="#b91c1c" onPress={() => excluirTreinos(item.id)} />
                </View>
            )}
        />

        <View style={estilos.rodape}>
            <Button title="Voltar" onPress={() => router.back()} />
            <Button title="Início" onPress={() => router.replace("/")} />
        </View>
    </SafeAreaView>
);
}

const estilos = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16 
  },
  titulo: { 
    fontSize: 18, 
    fontWeight: "600", 
    marginBottom: 8 
  },
  linhaEntrada: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 8, 
    gap: 8 
  },
  campoTexto: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  textoItem: { 
    fontSize: 16, 
    paddingVertical: 6 
  },
  itemLinha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  rodape: { 
    flexDirection: "row", 
    gap: 8, 
    marginTop: 8 
  },
});