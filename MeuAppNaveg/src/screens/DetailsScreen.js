import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { id } = route.params || { id: 'N/A' };
  const [isError, setIsError] = useState(true);

  if (isError) return (
    <View style={styles.container}>
      <Text style={{ color: 'red' }}>Erro ao carregar dados!</Text>
      <Button title="Tentar Novamente" onPress={() => setIsError(false)} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text>ID do Detalhe: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center' } });