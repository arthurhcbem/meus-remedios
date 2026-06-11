import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, Image, Modal, TextInput, Alert } from 'react-native';
import api from '../services/api';
import { Remedio } from '../types/remedio';
import RemedioCard from '../components/RemedioCard';

export default function HomeScreen() {
  const [remedios, setRemedios] = useState<Remedio[]>([]);
  const [modalVisivel, setModalVisivel] = useState(false);

  // NOVO: Guarda o ID do remédio se estivermos editando. Se for null, estamos criando um novo.
  const [idEditando, setIdEditando] = useState<number | null>(null);

  const [nome, setNome] = useState('');
  const [dosagem, setDosagem] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [intervaloHoras, setIntervaloHoras] = useState('');
  const [observacoes, setObservacoes] = useState('');

  useEffect(() => {
    carregarRemedios();
  }, []);

  async function carregarRemedios() {
    try {
      const response = await api.get<Remedio[]>('/api/v1/remedios/');
      setRemedios(response.data);
    } catch (error) {
      console.error("Erro ao buscar remédios:", error);
    }
  }

  async function excluirRemedio(id: number) {
    try {
      await api.delete(`/api/v1/remedios/${id}`);
      carregarRemedios();
    } catch (error) {
      console.error("Erro ao excluir remédio:", error);
    }
  }

  // NOVO: Função que é chamada ao clicar no lápis
  function abrirModalEdicao(remedio: Remedio) {
    setIdEditando(remedio.id);
    setNome(remedio.nome);
    setDosagem(remedio.dosagem);
    setDataInicio(remedio.data_inicio);
    // Convertendo o número de volta para string para aparecer no TextInput
    setIntervaloHoras(remedio.intervalo_horas.toString());
    setObservacoes(remedio.observacoes || '');
    
    setModalVisivel(true);
  }

  // NOVO: Função para fechar o modal e limpar tudo (cancela a edição)
  function fecharModal() {
    setModalVisivel(false);
    setIdEditando(null);
    setNome('');
    setDosagem('');
    setDataInicio('');
    setIntervaloHoras('');
    setObservacoes('');
  }

  async function salvarRemedio() {
    if (!nome || !intervaloHoras) {
      Alert.alert("Atenção", "Por favor, preencha pelo menos o nome e o intervalo.");
      return;
    }

    try {
      const payload = {
        nome: nome,
        dosagem: dosagem,
        data_inicio: dataInicio,
        intervalo_horas: parseInt(intervaloHoras),
        observacoes: observacoes
      };

      if (idEditando) {
        // Se temos um idEditando, é uma atualização (PUT)
        await api.put(`/api/v1/remedios/${idEditando}`, payload);
      } else {
        // Se não temos, é uma criação (POST)
        await api.post('/api/v1/remedios/', payload);
      }

      fecharModal(); // Limpa os campos e fecha
      carregarRemedios(); // Atualiza a lista
      
    } catch (error: any) {
      if (error.response) {
        console.error("Erro detalhado do Back-end:", JSON.stringify(error.response.data, null, 2));
        Alert.alert("Erro de Validação", "Verifique o formato dos dados (ex: data deve ser AAAA-MM-DD).");
      } else {
        console.error("Erro ao salvar remédio:", error);
        Alert.alert("Erro", "Não foi possível conectar ao servidor.");
      }
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <TouchableOpacity style={styles.botaoAdd} onPress={() => setModalVisivel(true)}>
        <Text style={styles.textoBotao}>Adicionar novo remédio</Text>
      </TouchableOpacity>

      <FlatList
        data={remedios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <RemedioCard
            remedio={item}
            onDelete={excluirRemedio}
            onEdit={abrirModalEdicao} // Passando a função de edição para o cartão
          />
        )}
        contentContainerStyle={styles.lista}
      />

      <Modal visible={modalVisivel} animationType="slide" transparent={true}>
        <View style={styles.modalFundo}>
          <View style={styles.modalConteudo}>
            {/* O título muda dependendo se estamos criando ou editando */}
            <Text style={styles.modalTitulo}>
              {idEditando ? "Editar Remédio" : "Novo Remédio"}
            </Text>

            <TextInput placeholder="Nome do Remédio" value={nome} onChangeText={setNome} style={styles.input} />
            <TextInput placeholder="Dosagem (ex: 50mg)" value={dosagem} onChangeText={setDosagem} style={styles.input} />
            <TextInput placeholder="Data de Início (AAAA-MM-DD)" value={dataInicio} onChangeText={setDataInicio} style={styles.input} />
            <TextInput placeholder="Intervalo em Horas (ex: 8)" value={intervaloHoras} onChangeText={setIntervaloHoras} style={styles.input} keyboardType="numeric" />
            <TextInput placeholder="Observações" value={observacoes} onChangeText={setObservacoes} style={styles.input} />

            <View style={styles.modalBotoesContainer}>
              <TouchableOpacity style={styles.botaoCancelar} onPress={fecharModal}>
                <Text style={styles.textoBotaoCancelar}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.botaoSalvar} onPress={salvarRemedio}>
                <Text style={styles.textoBotaoSalvar}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },
  logo: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginTop: '20%',
    marginBottom: 20,
  },
  botaoAdd: {
    backgroundColor: '#00a5cb',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30
  },
  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16
  },
  lista: {
    paddingBottom: 20
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20
  },
  modalConteudo: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  modalTitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#f9f9f9'
  },
  modalBotoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15
  },
  botaoCancelar: {
    flex: 1,
    padding: 15,
    marginRight: 10,
    backgroundColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center'
  },
  botaoSalvar: {
    flex: 1,
    padding: 15,
    marginLeft: 10,
    backgroundColor: '#34C759',
    borderRadius: 8,
    alignItems: 'center'
  },
  textoBotaoCancelar: { color: '#333', fontWeight: 'bold' },
  textoBotaoSalvar: { color: '#fff', fontWeight: 'bold' }
});
