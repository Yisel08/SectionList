import { StatusBar } from 'expo-status-bar';
import { SectionList, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const datos = [
    {
      title: 'Lenguajes',
      data: ['JavaScript', 'Python', 'Java', 'PHP'],
    },
    {
      title: 'Frameworks',
      data: ['React Native', 'Laravel', 'Django', 'Spring Boot'],
    },
    {
      title: 'Bases de datos',
      data: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite'],
    },
  ];

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Mi lista de tecnologías
      </Text>

      <SectionList
        sections={datos}
        keyExtractor={(item, index) => item + index}

        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTexto}>
              {item}
            </Text>
          </View>
        )}

        renderSectionHeader={({ section }) => (
          <View style={styles.header}>
            <Text style={styles.headerTexto}>
              {section.title}
            </Text>
          </View>
        )}
      />

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 50,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  header: {
    backgroundColor: '#5183ef',
    padding: 12,
    marginTop: 10,
  },

  headerTexto: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  item: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 10,
    marginTop: 5,
    borderRadius: 8,
  },

  itemTexto: {
    fontSize: 17,
  },
});