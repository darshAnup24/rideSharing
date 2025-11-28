import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const RideDetailsScreen = ({ navigation, route }) => {
  // Sample ride data - in real app, this would come from route.params
  const rideDetails = route?.params?.ride || {
    driverName: 'John Doe',
    rating: 4.8,
    verified: true,
    from: 'Downtown Area',
    to: 'Tech Park',
    time: 'Today, 09:00 AM',
    seats: 3,
    price: '$5.00',
    community: 'Tech Professionals',
    carModel: 'Toyota Camry',
    carColor: 'Silver',
    licensePlate: 'ABC-1234',
    totalRides: 127,
  };

  const handleRequestRide = () => {
    console.log('Requesting ride...');
    navigation.navigate('RideConfirmation', { ride: rideDetails });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Route Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Route</Text>
          
          <View style={styles.routeContainer}>
            <View style={styles.routePoint}>
              <View style={styles.startDot} />
              <View style={styles.routeInfo}>
                <Text style={styles.routeLabel}>From</Text>
                <Text style={styles.routeText}>{rideDetails.from}</Text>
              </View>
            </View>

            <View style={styles.routeLine} />

            <View style={styles.routePoint}>
              <View style={styles.endDot} />
              <View style={styles.routeInfo}>
                <Text style={styles.routeLabel}>To</Text>
                <Text style={styles.routeText}>{rideDetails.to}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Driver Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Driver Information</Text>
          
          <View style={styles.driverHeader}>
            <View style={styles.driverAvatar}>
              <Text style={styles.driverInitial}>{rideDetails.driverName.charAt(0)}</Text>
            </View>
            
            <View style={styles.driverInfo}>
              <View style={styles.driverNameRow}>
                <Text style={styles.driverName}>{rideDetails.driverName}</Text>
                {rideDetails.verified && (
                  <View style={styles.verifiedBadge}>
                    <Text style={styles.verifiedText}>✓ Verified</Text>
                  </View>
                )}
              </View>
              
              <View style={styles.ratingRow}>
                <Text style={styles.ratingStars}>⭐ {rideDetails.rating}</Text>
                <Text style={styles.totalRides}>• {rideDetails.totalRides} rides</Text>
              </View>
            </View>
          </View>

          <View style={styles.carInfo}>
            <View style={styles.carDetail}>
              <Text style={styles.carLabel}>Vehicle</Text>
              <Text style={styles.carValue}>{rideDetails.carModel}</Text>
            </View>
            <View style={styles.carDetail}>
              <Text style={styles.carLabel}>Color</Text>
              <Text style={styles.carValue}>{rideDetails.carColor}</Text>
            </View>
            <View style={styles.carDetail}>
              <Text style={styles.carLabel}>Plate</Text>
              <Text style={styles.carValue}>{rideDetails.licensePlate}</Text>
            </View>
          </View>
        </View>

        {/* Ride Details Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ride Details</Text>
          
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={styles.detailIcon}>🕐</Text>
              <View>
                <Text style={styles.detailLabel}>Departure</Text>
                <Text style={styles.detailValue}>{rideDetails.time}</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailIcon}>💺</Text>
              <View>
                <Text style={styles.detailLabel}>Available Seats</Text>
                <Text style={styles.detailValue}>{rideDetails.seats} seats</Text>
              </View>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={styles.detailIcon}>💰</Text>
              <View>
                <Text style={styles.detailLabel}>Price per Seat</Text>
                <Text style={styles.detailValue}>{rideDetails.price}</Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailIcon}>🏢</Text>
              <View>
                <Text style={styles.detailLabel}>Community</Text>
                <Text style={styles.detailValue}>{rideDetails.community}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total Price</Text>
          <Text style={styles.priceAmount}>{rideDetails.price}</Text>
        </View>
        
        <TouchableOpacity style={styles.requestButton} onPress={handleRequestRide}>
          <Text style={styles.requestButtonText}>Request Ride</Text>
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
    paddingBottom: 100,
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
    color: '#333333',
    marginBottom: 16,
  },
  routeContainer: {
    paddingVertical: 8,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  startDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#1E6BE8',
    marginTop: 4,
    marginRight: 16,
  },
  endDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FF5252',
    marginTop: 4,
    marginRight: 16,
  },
  routeLine: {
    width: 3,
    height: 40,
    backgroundColor: '#E0E0E0',
    marginLeft: 6,
    marginVertical: 8,
  },
  routeInfo: {
    flex: 1,
  },
  routeLabel: {
    fontSize: 13,
    color: '#999999',
    marginBottom: 4,
  },
  routeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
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
  driverNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  driverName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  verifiedBadge: {
    backgroundColor: '#E8F5E9',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4CAF50',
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
  totalRides: {
    fontSize: 14,
    color: '#999999',
    marginLeft: 4,
  },
  carInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  carDetail: {
    flex: 1,
  },
  carLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
  carValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 16,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  detailIcon: {
    fontSize: 24,
    marginTop: 2,
  },
  detailLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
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
  priceContainer: {
    marginRight: 16,
  },
  priceLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 2,
  },
  priceAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E6BE8',
  },
  requestButton: {
    flex: 1,
    height: 52,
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
  requestButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default RideDetailsScreen;
