import { View, Text } from 'react-native';
import { useEffect } from 'react';
import api from '../services/api'; // O Expo Router entende o caminho

export default function HomeScreen() {
  useEffect(() => {
    api.get('/api/v1/remedios')
      .then(response => console.log(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Verifique o terminal para o log dos remédios!</Text>
    </View>
  );
}
