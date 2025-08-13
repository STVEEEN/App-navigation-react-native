import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  const navigateToStudent = () => {
    navigation.navigate('Student');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header con logo */}
        <View style={styles.header}>
          <Image 
            source={{ uri: 'https://via.placeholder.com/120x120/2196F3/ffffff?text=ITR' }}
            style={styles.logo}
          />
          <Text style={styles.institutionName}>
            Instituto Técnico Ricaldone
          </Text>
        </View>

        {/* Información del módulo */}
        <View style={styles.moduleInfo}>
          <Text style={styles.moduleTitle}>
            Módulo 3.5
          </Text>
          <Text style={styles.moduleSubtitle}>
            Desarrollo de componentes para dispositivos móviles
          </Text>
          
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>Descripción:</Text>
            <Text style={styles.description}>
              Este módulo se enfoca en el desarrollo de aplicaciones móviles 
              utilizando React Native, abarcando conceptos fundamentales como 
              navegación entre pantallas, componentización, manejo de props 
              y desarrollo de interfaces de usuario responsivas.
            </Text>
          </View>

          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              <Text style={styles.infoLabel}>Docente:</Text> Ing. Wilfredo Granados
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.infoLabel}>Nivel:</Text> 3° año de bachillerato
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.infoLabel}>Especialidad:</Text> Desarrollo de Software
            </Text>
          </View>
        </View>

        {/* Botón de navegación */}
        <TouchableOpacity 
          style={styles.navigateButton} 
          onPress={navigateToStudent}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Ver Información del Estudiante</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  institutionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  moduleInfo: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    flex: 1,
    marginVertical: 20,
  },
  moduleTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2196F3',
    textAlign: 'center',
    marginBottom: 8,
  },
  moduleSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  descriptionContainer: {
    marginBottom: 20,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    textAlign: 'justify',
  },
  infoContainer: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  infoLabel: {
    fontWeight: 'bold',
    color: '#2196F3',
  },
  navigateButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;