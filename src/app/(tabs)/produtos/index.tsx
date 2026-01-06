import { Ionicons } from '@expo/vector-icons';
import { eq } from 'drizzle-orm';
import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, TouchableOpacity, View, } from 'react-native';
import { ThemedText } from '../../../../components/themed-text';
import { ThemedView } from '../../../../components/themed-view';
import { db } from '../../../database';
import { cliente, produto } from '../../../database/schemas';

 

export default function ListaProdutos() {
  const [data, setData] = useState<any[]>([]);

  const handleDeletar = async (id: number) => {
  Alert.alert(
    "Excluir Produto",
    "Tem certeza que deseja remover este produto?",
    [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Excluir", 
        style: "destructive", 
        onPress: async () => {
          try {
            await db.delete(produto).where(eq(produto.id, id));
            fetchProdutos(); // Atualiza a lista após deletar
          } catch (error) {
            Alert.alert("Erro", "Não foi possível excluir o produto.");
          }
        } 
      }
    ]
  );
};

  const fetchProdutos = async () => {
    try {
      // Busca produtos e o nome do cliente vinculado
      const result = await db
        .select({
          id: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          clienteNome: cliente.nome,
        })
        .from(produto)
        .leftJoin(cliente, eq(produto.clienteId, cliente.id));
      
      setData(result);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  };

  // Atualiza a lista toda vez que você entra na aba
  useFocusEffect(
    useCallback(() => {
      fetchProdutos();
    }, [])
  );

return (
  <ThemedView style={{ flex: 1, padding: 20 }}>
    <ThemedText type="title" style={{ marginBottom: 20 }}>Lista de Produtos</ThemedText>

    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      ListEmptyComponent={
        <ThemedText>Nenhum produto cadastrado.</ThemedText>
      }
renderItem={({ item }) => (
  <ThemedView style={{ 
    padding: 15, 
    borderRadius: 10, 
    backgroundColor: '#f9f9f9', 
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row', // Adicionado para colocar a lixeira ao lado
    justifyContent: 'space-between', // Empurra o conteúdo para as pontas
    alignItems: 'center'
  }}>
    <View style={{ flex: 1 }}>
      <ThemedText style={{ fontSize: 18, fontWeight: 'bold', color: '#333' }}>
        {item.nome}
      </ThemedText>
      <ThemedText style={{ color: '#666' }}>
        Preço: R$ {(item.preco / 100).toFixed(2)}
      </ThemedText>
      <ThemedText style={{ color: '#007AFF', marginTop: 5 }}>
        👤 {item.clienteNome || 'Sem cliente'}
      </ThemedText>
    </View>

    {/* BOTÃO DE EXCLUIR */}
    <TouchableOpacity onPress={() => handleDeletar(item.id)} style={{ padding: 10 }}>
      <Ionicons name="trash-outline" size={22} color="#FF3B30" />
    </TouchableOpacity>
  </ThemedView>
)}    />

    {/* Botão para novo produto */}
    <Link href="/produtos/form" asChild>
      <Pressable style={{
        position: 'absolute',
        right: 20,
        bottom: 20,
        backgroundColor: '#007AFF',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
      }}>
        <ThemedText style={{ color: 'white', fontSize: 30, fontWeight: 'bold' }}>+</ThemedText>
      </Pressable>
    </Link>
  </ThemedView>
);
}