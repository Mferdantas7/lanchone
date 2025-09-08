import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello!</Text>
      <Text>
        Welcome to my{' '}
        <Text style={styles.app}>App</Text>!
      </Text>
      <View style={{ paddingTop: 20 }}>
        <Image
          source={{
            uri: ''
          }}
          style={{
            width: 200,
            height: 200,
            borderRadius: 20,
            borderColor: '#8bcfd4ff',
            borderWidth: 2,
          }}
        />
        <View style={{ marginTop: 20}}><Button title="hi"/></View>
      </View>
      <StatusBar style="auto" />
      <Text style={{paddingTop: 20}}>made by Erick</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    color: '#000000ff',
  },
  container: {
    flex: 1,
    backgroundColor: '#b6e4e7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#1b1721ff',
    fontSize: 60,
    fontWeight: 'bold',
  },
});