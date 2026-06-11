import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Remedio } from '../types/remedio';

// Adicionamos o onEdit nas propriedades que o cartão recebe
interface Props {
  remedio: Remedio;
  onDelete: (id: number) => void;
  onEdit: (remedio: Remedio) => void;
}

export default function RemedioCard({ remedio, onDelete, onEdit }: Props) {
  const confirmarExclusao = () => {
    Alert.alert("Excluir", `Deseja realmente excluir o remédio ${remedio.nome}?`, [
      { text: "Não", style: "cancel" },
      { text: "Sim", style: 'destructive', onPress: () => onDelete(remedio.id) }
    ]);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{remedio.nome}</Text>
      <Text>Dosagem: {remedio.dosagem}</Text>
      <Text>Início: {remedio.data_inicio}</Text>
      
      {/* Aqui estava o erro visual! Agora estamos lendo intervalo_horas com underline */}
      <Text>Intervalo entre doses: {remedio.intervalo_horas}h</Text>
      
      {/* Só exibe a linha de observação se ela existir */}
      {remedio.observacoes ? <Text>Obs: {remedio.observacoes}</Text> : null}
      
      <View style={styles.botoes}>
        {/* Adicionamos a ação de Editar no lápis */}
        <TouchableOpacity style={styles.botaoAcao} onPress={() => onEdit(remedio)}>
          <Text>✏️</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.botaoAcao} onPress={confirmarExclusao}>
          <Text>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 15,
    marginTop: 10
  },
  botaoAcao: {
    padding: 5
  }
});
