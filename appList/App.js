import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Keyboard,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Octicons from '@expo/vector-icons/Octicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function App() {
  const [novaTarefa, setNovaTarefa] = useState('');
  const [listaTarefas, setListaTarefas] = useState([]);

  // Adiciona a tarefa com status de não concluída
  const adicionarTarefa = () => {
    if (novaTarefa.trim() === '') return;
    
    const tarefaObjetivo = {
      id: String(Date.now()),
      texto: novaTarefa,
      concluida: false // Novo estado para saber se foi riscada
    };

    setListaTarefas([...listaTarefas, tarefaObjetivo]);
    setNovaTarefa('');
    Keyboard.dismiss(); // Esconde o teclado após adicionar
  };

  // Remove a tarefa da lista
  const removerTarefa = (idParaRemover) => {
    const listaFiltrada = listaTarefas.filter(item => item.id !== idParaRemover);
    setListaTarefas(listaFiltrada);
  };

  // Alterna entre concluída e não concluída
  const alternarTarefa = (idParaAlternar) => {
    const listaAtualizada = listaTarefas.map(item => {
      if (item.id === idParaAlternar) {
        return { ...item, concluida: !item.concluida };
      }
      return item;
    });
    setListaTarefas(listaAtualizada);
  };

  // Componente visual para quando a lista estiver vazia
  const ListaVazia = () => (
    <View style={styles.emptyContainer}>
      <MaterialIcons name="fact-check" size={50} color="#333" />
      <Text style={styles.emptyText}>Você não tem tarefas hoje.</Text>
      <Text style={styles.emptySubText}>Que tal adicionar uma ali em cima?</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <Text style={styles.title}>Minhas Tarefas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="O que vamos fazer hoje?"
          placeholderTextColor="#888"
          value={novaTarefa}
          onChangeText={setNovaTarefa}
        />
        <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>
          <Octicons name="plus-circle" size={30} color="black" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={listaTarefas.length === 0 ? { flex: 1 } : { paddingBottom: 20 }}
        ListEmptyComponent={<ListaVazia />}
        renderItem={({ item }) => (
          <View style={[styles.itemLista, item.concluida && styles.itemListaConcluida]}>
            
            {/* Tocar no texto alterna o status da tarefa */}
            <TouchableOpacity 
              style={styles.areaTexto} 
              onPress={() => alternarTarefa(item.id)}
            >
              <Text style={[styles.textoItem, item.concluida && styles.textoItemConcluido]}>
                {item.texto}
              </Text>
            </TouchableOpacity>

            {/* O botão vermelho circular que você pediu anteriormente */}
            <TouchableOpacity 
              style={styles.botaoRemover} 
              onPress={() => removerTarefa(item.id)}
            >
              <Text style={styles.textoBotaoRemover}>X</Text>
            </TouchableOpacity>
            
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingTop: 70,
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 25,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 14,
    height: 60,
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 30,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: 'black',
  },
  botaoAdicionar: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemLista: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemListaConcluida: {
    backgroundColor: '#E0E0E0', // Fundo mais escuro quando concluída
  },
  areaTexto: {
    flex: 1,
    paddingRight: 10,
  },
  textoItem: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  textoItemConcluido: {
    color: '#888',
    textDecorationLine: 'line-through', // Efeito de riscado
  },
  botaoRemover: {
    backgroundColor: '#FF3B30',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotaoRemover: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
  },
  emptySubText: {
    color: '#888',
    fontSize: 14,
    marginTop: 5,
  }
});