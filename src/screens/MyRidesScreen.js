import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';

const MyRidesScreen = ({ navigation }) => {
  const upcomingRides = [
    {
      id: 1,
      date: 'Today',
      time: '09:00 AM',
      from: 'MG Road Metro Station',
      to: 'Whitefield Tech Park',
      driverName: 'Rajesh Kumar',
      price: '₹150',
      vehicle: 'Honda City',
    },
    {
      id: 2,
      date: 'Tomorrow',
      time: '08:30 AM',
      from: 'Indiranagar',
      to: 'Koramangala',
      driverName: 'Priya Sharma',
      price: '₹80',
      vehicle: 'Maruti Swift',
    },
  ];

  const pastRides = [
    {
      id: 3,
      date: 'Nov 26',
      time: '05:30 PM',
      from: 'Electronic City',
      to: 'HSR Layout',
      driverName: 'Amit Patel',
      price: '₹120',
      vehicle: 'Hyundai i20',
    },
    {
      id: 4,
      date: 'Nov 25',
      time: '09:15 AM',
      from: 'Whitefield',
      to: 'MG Road',
      driverName: 'Neha Reddy',
      price: '₹140',
      vehicle: 'Toyota Etios',
    },
    {
      id: 5,
      date: 'Nov 24',
      time: '06:00 PM',
      from: 'Koramangala',
      to: 'Indiranagar',
      driverName: 'Suresh Iyer',
      price: '₹75',
      vehicle: 'Maruti Baleno',
    },
  ];

  const RideCard = ({ ride }) => (
    <TouchableOpacity
      style={styles.rideCard}
      onPress={() => navigation.navigate('RideDetails', { ride })}
    >
      <View style={styles.cardTop}>
        <View style={styles.routeContainer}>
          <View style={styles.routeDots}>
            <View style={styles.startDot} />
            <View style={styles.routeLine} />
            <View style={styles.endDot} />
          </View>
          <View style={styles.routeInfo}>
            <Text style={styles.locationText}>{ride.from}</Text>
            <Text style={styles.locationText}>{ride.to}</Text>
          </View>
        </View>
      </View>

      <View style={styles.cardDivider} />

      <View style={styles.cardBottom}>
        <View style={styles.rideInfo}>
          <Text style={styles.dateText}>
            {ride.date} • {ride.time}
          </Text>
          <View style={styles.driverRow}>
            <Feather name="user" size={14} color="#666666" />
            <Text style={styles.driverText}>{ride.driverName}</Text>
            <Text style={styles.vehicleText}>• {ride.vehicle}</Text>
          </View>
        </View>
        <Text style={styles.priceText}>{ride.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your rides</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Upcoming Rides Section */}
        {upcomingRides.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming</Text>
            {upcomingRides.map((ride) => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </View>
        )}

        {/* Past Rides Section */}
        {pastRides.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Past</Text>
            {pastRides.map((ride) => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </View>
        )}

        {/* Empty State */}
        {upcomingRides.length === 0 && pastRides.length === 0 && (
          <View style={styles.emptyState}>
            <Feather name="inbox" size={64} color="#D0D0D0" />
            <Text style={styles.emptyText}>No rides yet</Text>
            <Text style={styles.emptySubtext}>
              Book your first ride to get started
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999999',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  rideCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTop: {
    padding: 16,
  },
  routeContainer: {
    flexDirection: 'row',
  },
  routeDots: {
    width: 24,
    alignItems: 'center',
    paddingTop: 2,
  },
  startDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1E6BE8',
  },
  routeLine: {
    width: 2,
    height: 24,
    backgroundColor: '#E0E0E0',
    marginVertical: 4,
  },
  endDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#333333',
  },
  routeInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  locationText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 2,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 16,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  rideInfo: {
    flex: 1,
  },
  dateText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 6,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 6,
  },
  vehicleText: {
    fontSize: 14,
    color: '#999999',
    marginLeft: 4,
  },
  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999999',
    marginTop: 8,
  },
});

export default MyRidesScreen;
