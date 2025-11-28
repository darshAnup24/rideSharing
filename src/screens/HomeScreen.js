import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
  const recentLocations = [
    { id: 1, name: 'MG Road Metro Station', address: 'MG Road, Bangalore', icon: '🏢' },
    { id: 2, name: 'Home', address: 'Whitefield, Bangalore', icon: '🏠' },
    { id: 3, name: 'Indiranagar', address: '100 Feet Road, Bangalore', icon: '📍' },
  ];

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.userName}>Darshan</Text>
          </View>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Feather name="user" size={24} color="#1E6BE8" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Large Search Box */}
        <View style={styles.searchSection}>
          <TouchableOpacity 
            style={styles.searchBox}
            onPress={() => navigation.navigate('FindRide')}
          >
            <View style={styles.searchIconContainer}>
              <Feather name="search" size={24} color="#1E6BE8" />
            </View>
            <Text style={styles.searchText}>Where to?</Text>
            <View style={styles.searchArrow}>
              <Feather name="chevron-right" size={20} color="#999999" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Recent Locations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent locations</Text>
          {recentLocations.map(location => (
            <TouchableOpacity 
              key={location.id}
              style={styles.locationCard}
              onPress={() => navigation.navigate('FindRide')}
            >
              <View style={styles.locationIcon}>
                <Text style={styles.locationEmoji}>{location.icon}</Text>
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.locationName}>{location.name}</Text>
                <Text style={styles.locationAddress}>{location.address}</Text>
              </View>
              <Feather name="chevron-right" size={20} color="#D0D0D0" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('OfferRide')}
            >
              <View style={styles.quickActionIcon}>
                <Feather name="plus-circle" size={28} color="#1E6BE8" />
              </View>
              <Text style={styles.quickActionText}>Offer Ride</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('History')}
            >
              <View style={styles.quickActionIcon}>
                <Feather name="clock" size={28} color="#1E6BE8" />
              </View>
              <Text style={styles.quickActionText}>My Rides</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Map Preview */}
        <View style={styles.mapSection}>
          <Text style={styles.sectionTitle}>Nearby rides</Text>
          <View style={styles.mapPlaceholder}>
            <Feather name="map" size={48} color="#999999" />
            <Text style={styles.mapText}>Map View</Text>
            <Text style={styles.mapSubtext}>See available rides around you</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: '#666666',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 4,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: '#FFFFFF',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  searchText: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  searchArrow: {
    marginLeft: 8,
  },
  section: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  locationIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  locationEmoji: {
    fontSize: 20,
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  locationAddress: {
    fontSize: 14,
    color: '#999999',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8ECEF',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
  },
  mapSection: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginTop: 8,
    marginBottom: 20,
  },
  mapPlaceholder: {
    height: 240,
    backgroundColor: '#F5F7FA',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8ECEF',
  },
  mapText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666666',
    marginTop: 12,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#999999',
    marginTop: 4,
  },
});

export default HomeScreen;
