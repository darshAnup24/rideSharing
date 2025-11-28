import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';

const OfferRideScreen = ({ navigation }) => {
  const [start, setStart] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [seats, setSeats] = useState('');
  const [price, setPrice] = useState('');
  const [womenOnly, setWomenOnly] = useState(false);
  const [sameCommunity, setSameCommunity] = useState(false);

  const handlePostRide = () => {
    console.log('Posting ride...', {
      start,
      destination,
      date,
      time,
      seats,
      price,
      womenOnly,
      sameCommunity,
    });
    
    // Handle post ride logic here
    // After successful post, navigate to confirmation or home
    navigation.navigate('RideConfirmation');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Offer a Ride</Text>
            <Text style={styles.headerSubtitle}>Share your journey with others</Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Ride Details</Text>

            {/* Start Location */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Starting Point</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter starting location"
                placeholderTextColor="#999999"
                value={start}
                onChangeText={setStart}
              />
            </View>

            {/* Destination */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Destination</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter destination"
                placeholderTextColor="#999999"
                value={destination}
                onChangeText={setDestination}
              />
            </View>

            {/* Date and Time Row */}
            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.label}>Date</Text>
                <TextInput
                  style={styles.input}
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor="#999999"
                  value={date}
                  onChangeText={setDate}
                />
              </View>

              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.label}>Time</Text>
                <TextInput
                  style={styles.input}
                  placeholder="HH:MM"
                  placeholderTextColor="#999999"
                  value={time}
                  onChangeText={setTime}
                />
              </View>
            </View>

            {/* Seats and Price Row */}
            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.label}>Available Seats</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 3"
                  placeholderTextColor="#999999"
                  value={seats}
                  onChangeText={setSeats}
                  keyboardType="number-pad"
                />
              </View>

              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.label}>Price per Seat</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., $5.00"
                  placeholderTextColor="#999999"
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>
          </View>

          {/* Preferences Card */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Preferences</Text>

            {/* Women-only Toggle */}
            <TouchableOpacity 
              style={styles.toggleOption}
              onPress={() => setWomenOnly(!womenOnly)}
            >
              <View style={styles.toggleInfo}>
                <Text style={styles.toggleLabel}>Women-only ride</Text>
                <Text style={styles.toggleDescription}>
                  Only female passengers can book
                </Text>
              </View>
              <View style={[styles.toggle, womenOnly && styles.toggleActive]}>
                <View style={[styles.toggleCircle, womenOnly && styles.toggleCircleActive]} />
              </View>
            </TouchableOpacity>

            {/* Same Community Toggle */}
            <TouchableOpacity 
              style={styles.toggleOption}
              onPress={() => setSameCommunity(!sameCommunity)}
            >
              <View style={styles.toggleInfo}>
                <Text style={styles.toggleLabel}>Same community only</Text>
                <Text style={styles.toggleDescription}>
                  Only members of your community
                </Text>
              </View>
              <View style={[styles.toggle, sameCommunity && styles.toggleActive]}>
                <View style={[styles.toggleCircle, sameCommunity && styles.toggleCircleActive]} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Post Button */}
          <TouchableOpacity style={styles.postButton} onPress={handlePostRide}>
            <Text style={styles.postButtonText}>Post Ride</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingBottom: 30,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E6BE8',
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    color: '#333333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  toggleOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  toggleInfo: {
    flex: 1,
    marginRight: 12,
  },
  toggleLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  toggleDescription: {
    fontSize: 13,
    color: '#999999',
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E0E0E0',
    padding: 2,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: '#1E6BE8',
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleCircleActive: {
    alignSelf: 'flex-end',
  },
  postButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#1E6BE8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#1E6BE8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  postButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default OfferRideScreen;
