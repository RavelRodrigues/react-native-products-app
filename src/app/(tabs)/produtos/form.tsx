import { eq } from 'drizzle-orm';
import { useEffect, useState } from 'react';
import { Alert, Button, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../../../../components/themed-text';
import { ThemedView } from '../../../../components/themed-view';
import { db } from '../../../database';
import { cliente, produto } from '../../../database/schemas';

export default function ProdutoForm() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [clienteId, setClienteId] = useState<number | null>(null);
  const [clientesLista, setClientesLista] = useState<any[]>([]);

  // Busca os clientes sempre que a tela abre
  useEffect(() => {
    async function loadClientes() {
      const data = await db.select().from(cliente).where(eq(cliente.ativo, true));
      setClientesLista(data);
    }
    loadClientes();
  }, []);

  const handleSalvar = async () => {
    const valorNumerico = parseFloat(preco);
    if (!nome || !preco || !clienteId) {
      
      Alert.alert("Atenção", "Preencha todos os campos e selecione um cliente.");
      return;
    }

    if (valorNumerico > 999999999) { 
      Alert.alert("Erro", "O preço parece estar muito alto. Por favor verifique.");
      return;
    }

    try {
      await db.insert(produto).values({
        nome: nome,
        preco: parseInt(preco), 
        clienteId: clienteId,
      });
      Alert.alert("Sucesso", "Produto cadastrado!");
      setNome('');
      setPreco('');
      setClienteId(null);
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar no SQLite.");
    }
  };

  return (
    <ThemedView style={{ flex: 1, padding: 20 }}>
      <ScrollView>
        <ThemedText type="title">Novo Produto</ThemedText>
        
        <TextInput 
          placeholder="Nome do Produto" 
          value={nome}
          onChangeText={setNome}
          style={{ backgroundColor: '#eee', padding: 15, borderRadius: 8, marginVertical: 10, color: '#000' }}
        />

        <TextInput 
          placeholder="Preço (em reais)" 
          value={preco}
          keyboardType="numeric"
          onChangeText={setPreco}
          maxLength={9}
          style={{ backgroundColor: '#eee', padding: 15, borderRadius: 8, marginVertical: 10, color: '#000' }}
        />

        <ThemedText type="subtitle" style={{ marginTop: 10 }}>Selecione o Cliente:</ThemedText>

        {/*CÓDIGO TOUCHABLEOPACITY */}
        {clientesLista.length === 0 ? (
          <ThemedText style={{ color: 'red', marginTop: 10 }}>Nenhum cliente ATIVO encontrado. Ative um na aba Clientes ou cadastre um cliente ativo.</ThemedText>
        ) : (
          clientesLista.map((c) => (
            <TouchableOpacity 
              key={c.id} 
              onPress={() => setClienteId(c.id)}
              style={{
                padding: 15,
                backgroundColor: clienteId === c.id ? '#007AFF' : '#f0f0f0', 
                borderRadius: 8,
                marginVertical: 5
              }}
            >
              <ThemedText style={{ color: clienteId === c.id ? 'white' : 'black' }}>
                {c.nome}
              </ThemedText>
            </TouchableOpacity>
          ))
        )}
        

        <View style={{ marginTop: 30 }}>
          <Button title="Salvar Produto" onPress={handleSalvar} />
        </View>
      </ScrollView>
    </ThemedView>
  );
}