import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const RideTrackingScreen = ({ navigation, route }) => {
  const [eta, setEta] = useState('5 mins');

  // Sample driver data
  const driverData = route?.params?.driver || {
    name: 'John Doe',
    rating: 4.8,
    carModel: 'Toyota Camry',
    carColor: 'Silver',
    licensePlate: 'ABC-1234',
    phone: '+1 234 567 8900',
  };

  // Simulate ETA updates
  useEffect(() => {
    const interval = setInterval(() => {
      const minutes = Math.floor(Math.random() * 10) + 1;
      setEta(`${minutes} mins`);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleCallDriver = () => {
    console.log('Calling driver...');
  };

  const handleMessageDriver = () => {
    navigation.navigate('Chat');
  };

  return (
    <View style={styles.container}>
      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapIcon}>🗺️</Text>
          <Text style={styles.mapText}>Live Tracking</Text>
          <Text style={styles.mapSubtext}>Driver is on the way</Text>
          
          {/* Location Markers */}
          <View style={styles.markersContainer}>
            <View style={styles.marker}>
              <Text style={styles.markerIcon}>📍</Text>
              <Text style={styles.markerText}>Your Location</Text>
            </View>
            <View style={styles.marker}>
              <Text style={styles.markerIcon}>🚗</Text>
              <Text style={styles.markerText}>Driver Location</Text>
            </View>
          </View>
        </View>

        {/* ETA Badge */}
        <View style={styles.etaBadge}>
          <Text style={styles.etaLabel}>ETA</Text>
          <Text style={styles.etaTime}>{eta}</Text>
        </View>
      </View>

      {/* Driver Info Card */}
      <View style={styles.driverCard}>
        <View style={styles.driverHeader}>
          <View style={styles.driverAvatar}>
            <Text style={styles.driverInitial}>{driverData.name.charAt(0)}</Text>
          </View>
          
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>{driverData.name}</Text>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingStars}>⭐ {driverData.rating}</Text>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.iconButton} onPress={handleCallDriver}>
              <Text style={styles.iconButtonText}>📞</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={handleMessageDriver}>
              <Text style={styles.iconButtonText}>💬</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Car Details */}
        <View style={styles.carDetails}>
          <View style={styles.carDetailItem}>
            <Text style={styles.carDetailLabel}>Vehicle</Text>
            <Text style={styles.carDetailValue}>{driverData.carModel}</Text>
          </View>
          <View style={styles.carDetailItem}>
            <Text style={styles.carDetailLabel}>Color</Text>
            <Text style={styles.carDetailValue}>{driverData.carColor}</Text>
          </View>
          <View style={styles.carDetailItem}>
            <Text style={styles.carDetailLabel}>Plate</Text>
            <Text style={styles.carDetailValue}>{driverData.licensePlate}</Text>
          </View>
        </View>

        {/* Status */}
        <View style={styles.statusContainer}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Driver is on the way to pick you up</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mapIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  mapText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E6BE8',
    marginBottom: 8,
  },
  mapSubtext: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 30,
  },
  markersContainer: {
    flexDirection: 'row',
    gap: 30,
  },
  marker: {
    alignItems: 'center',
  },
  markerIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  markerText: {
    fontSize: 12,
    color: '#666666',
  },
  etaBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#1E6BE8',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  etaLabel: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 2,
    textAlign: 'center',
  },
  etaTime: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  driverCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 30,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  driverAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1E6BE8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  driverInitial: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingStars: {
    fontSize: 14,
    color: '#FFA726',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  iconButtonText: {
    fontSize: 20,
  },
  carDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: '#F5F7FA',
    borderRadius: 12,
    marginBottom: 16,
  },
  carDetailItem: {
    flex: 1,
    alignItems: 'center',
  },
  carDetailLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 6,
  },
  carDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 10,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 10,
  },
  statusText: {
    flex: 1,
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
});

export default RideTrackingScreen;
