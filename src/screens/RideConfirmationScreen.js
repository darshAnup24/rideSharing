import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const RideConfirmationScreen = ({ navigation, route }) => {
  // Sample ride data - in real app, this would come from route.params
  const rideData = route?.params?.ride || {
    driverName: 'John Doe',
    from: 'Downtown Area',
    to: 'Tech Park',
    time: 'Today, 09:00 AM',
    estimatedDuration: '25 mins',
    price: '$5.00',
    seats: 1,
  };

  const handleConfirmBooking = () => {
    Alert.alert(
      'Booking Confirmed!',
      'Your ride has been successfully booked.',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Home'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>✓</Text>
          </View>
          <Text style={styles.headerTitle}>Review Your Booking</Text>
          <Text style={styles.headerSubtitle}>Please confirm the details below</Text>
        </View>

        {/* Ride Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ride Summary</Text>

          {/* Route Section */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Route</Text>
            <View style={styles.routeContainer}>
              <View style={styles.routePoint}>
                <View style={styles.startDot} />
                <Text style={styles.routeText}>{rideData.from}</Text>
              </View>
              <View style={styles.routeLine} />
              <View style={styles.routePoint}>
                <View style={styles.endDot} />
                <Text style={styles.routeText}>{rideData.to}</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Pickup Time Section */}
          <View style={styles.section}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Pickup Time</Text>
                <Text style={styles.infoValue}>{rideData.time}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Duration</Text>
                <Text style={styles.infoValue}>{rideData.estimatedDuration}</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Driver Info Section */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Driver</Text>
            <View style={styles.driverRow}>
              <View style={styles.driverAvatar}>
                <Text style={styles.driverInitial}>{rideData.driverName.charAt(0)}</Text>
              </View>
              <View style={styles.driverInfo}>
                <Text style={styles.driverName}>{rideData.driverName}</Text>
                <Text style={styles.driverSubtext}>Will pick you up</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Cost Section */}
          <View style={styles.section}>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Estimated Cost</Text>
              <Text style={styles.costValue}>{rideData.price}</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costSubtext}>Number of seats: {rideData.seats}</Text>
              <Text style={styles.costSubtext}>Per seat: {rideData.price}</Text>
            </View>
          </View>
        </View>

        {/* Important Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoCardTitle}>📌 Important Information</Text>
          <Text style={styles.infoCardText}>
            • Please be ready 5 minutes before pickup time{'\n'}
            • Driver will contact you once nearby{'\n'}
            • Cancellation charges may apply
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalAmount}>{rideData.price}</Text>
        </View>
        
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmBooking}>
          <Text style={styles.confirmButtonText}>Confirm Booking</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconText: {
    fontSize: 40,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#666666',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E6BE8',
    marginBottom: 20,
  },
  section: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 12,
  },
  routeContainer: {
    paddingLeft: 8,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  startDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1E6BE8',
    marginRight: 12,
  },
  endDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF5252',
    marginRight: 12,
  },
  routeLine: {
    width: 2,
    height: 30,
    backgroundColor: '#E0E0E0',
    marginLeft: 5,
    marginVertical: 6,
  },
  routeText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: '#999999',
    marginBottom: 6,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1E6BE8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  driverInitial: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 3,
  },
  driverSubtext: {
    fontSize: 13,
    color: '#999999',
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  costLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  costValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E6BE8',
  },
  costSubtext: {
    fontSize: 13,
    color: '#999999',
  },
  infoCard: {
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA726',
  },
  infoCardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  infoCardText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 22,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666666',
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E6BE8',
  },
  confirmButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#1E6BE8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E6BE8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default RideConfirmationScreen;
