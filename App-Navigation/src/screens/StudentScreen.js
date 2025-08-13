import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import StudentCard from '../components/StudentCard';

const StudentScreen = ({ navigation }) => {
  const studentData = {
    name: 'Eduardo Steven Chavez Ramirez',
    age: 18,
    imageUrl: 'https://via.placeholder.com/150x150/4CAF50/ffffff?text=ECR',
    additionalInfo: {
      institution: 'Instituto Técnico Ricaldone',
      grade: '3° año de bachillerato',
      specialty: 'Desarrollo de Software',
      module: 'Módulo 3.5: Desarrollo de componentes para dispositivos móviles',
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Título de la sección */}
          <View style={styles.headerSection}>
            <Text style={styles.sectionTitle}>Información del Estudiante</Text>
            <Text style={styles.sectionSubtitle}>
              Datos personales y académicos
            </Text>
          </View>

          {/* Componente StudentCard reutilizable */}
          <StudentCard 
            name={studentData.name}
            age={studentData.age}
            imageUrl={studentData.imageUrl}
            additionalInfo={studentData.additionalInfo}
          />

          {/* Información adicional */}
          <View style={styles.additionalInfoContainer}>
            <Text style={styles.additionalInfoTitle}>
              Sobre este proyecto
            </Text>
            <Text style={styles.additionalInfoText}>
              Esta aplicación demuestra la implementación de navegación entre 
              pantallas en React Native utilizando React Navigation. El componente 
              StudentCard es reutilizable y recibe datos a través de props, 
              cumpliendo con los principios de componentización.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Botón de regreso */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={goBack}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>← Regresar a Inicio</Text>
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
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 25,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  additionalInfoContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  additionalInfoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  additionalInfoText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    textAlign: 'justify',
  },
  buttonContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  backButton: {
    backgroundColor: '#4CAF50',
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

export default StudentScreen;