import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

const StudentCard = ({ name, age, imageUrl, additionalInfo }) => {
  return (
    <View style={styles.card}>
      {/* Header de la card */}
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>Tarjeta de Estudiante</Text>
      </View>

      {/* Contenido principal */}
      <View style={styles.cardContent}>
        {/* Imagen del estudiante */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: imageUrl }} 
            style={styles.studentImage}
            resizeMode="cover"
          />
        </View>

        {/* Información básica */}
        <View style={styles.basicInfo}>
          <Text style={styles.studentName}>{name}</Text>
          <Text style={styles.studentAge}>Edad: {age} años</Text>
        </View>

        {/* Información adicional */}
        {additionalInfo && (
          <View style={styles.additionalInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Institución:</Text>
              <Text style={styles.infoValue}>{additionalInfo.institution}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Grado:</Text>
              <Text style={styles.infoValue}>{additionalInfo.grade}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Especialidad:</Text>
              <Text style={styles.infoValue}>{additionalInfo.specialty}</Text>
            </View>
            
            <View style={styles.moduleInfo}>
              <Text style={styles.infoLabel}>Módulo actual:</Text>
              <Text style={styles.moduleText}>{additionalInfo.module}</Text>
            </View>
          </View>
        )}
      </View>

      {/* Footer de la card */}
      <View style={styles.cardFooter}>
        <Text style={styles.footerText}>
          React Native • Navegación • Props
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginVertical: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  cardHeader: {
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    alignItems: 'center',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  studentImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#4CAF50',
  },
  basicInfo: {
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  studentName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  studentAge: {
    fontSize: 16,
    color: '#666',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
  additionalInfo: {
    marginTop: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingVertical: 5,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
    flex: 0.4,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    flex: 0.6,
    textAlign: 'right',
  },
  moduleInfo: {
    marginTop: 10,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  moduleText: {
    fontSize: 13,
    color: '#555',
    marginTop: 5,
    lineHeight: 18,
  },
  cardFooter: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerText: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
});

export default StudentCard;