import React, { useState, useEffect } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [isEmpty, setIsEmpty] = useState(false);

  useEffect(() => {

    setTimeout(() => {
      setLoading(false);
      setIsEmpty(true);
    }, 2000);
  }, []);

  if (loading) return (
    <View style={styles.container}><ActivityIndicator size="large" /><Text>Carregando...</Text></View>
  );

  if (isEmpty) return (
    <View style={styles.container}>
      <Text>Nenhum dado encontrado (Empty).</Text>
      <Button title="Ir para Detalhes" onPress={() => navigation.navigate('Details', { id: '1' })} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text>Tela Home</Text>
      <Button title="Ir para Detalhes" onPress={() => navigation.navigate('Details', { id: '1' })} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center' } });