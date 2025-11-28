import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';

const EditProfileScreen = ({ navigation }) => {
  // Pre-filled with current user data
  const [name, setName] = useState('Team Dev');
  const [phone, setPhone] = useState('+1 234 567 8900');
  const [email, setEmail] = useState('teamdev@gmail.com');
  const [community, setCommunity] = useState('Tech Professionals');
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
  
  // Optional vehicle details
  const [carModel, setCarModel] = useState('Toyota Camry');
  const [carColor, setCarColor] = useState('Silver');
  const [licensePlate, setLicensePlate] = useState('ABC-1234');

  const communities = [
    'Tech Professionals',
    'University Students',
    'Healthcare Workers',
    'Corporate Employees',
    'Local Residents',
  ];

  const selectCommunity = (selectedCommunity) => {
    setCommunity(selectedCommunity);
    setShowCommunityDropdown(false);
  };

  const handleSaveChanges = () => {
    if (!name.trim() || !phone.trim() || !email.trim() || !community) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    console.log('Saving profile changes...', {
      name,
      phone,
      email,
      community,
      carModel,
      carColor,
      licensePlate,
    });

    Alert.alert(
      'Success',
      'Profile updated successfully!',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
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
        {/* Basic Information Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Basic Information</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor="#999999"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter phone number"
              placeholderTextColor="#999999"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter email address"
              placeholderTextColor="#999999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Community *</Text>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setShowCommunityDropdown(!showCommunityDropdown)}
            >
              <Text style={community ? styles.dropdownText : styles.dropdownPlaceholder}>
                {community || 'Select Community'}
              </Text>
              <Text style={styles.dropdownArrow}>{showCommunityDropdown ? '▲' : '▼'}</Text>
            </TouchableOpacity>

            {showCommunityDropdown && (
              <View style={styles.dropdownList}>
                {communities.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownItem}
                    onPress={() => selectCommunity(item)}
                  >
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* Vehicle Details Card (Optional) */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Vehicle Details</Text>
            <Text style={styles.optionalBadge}>Optional</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Add your vehicle information if you plan to offer rides
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Car Model</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Toyota Camry"
              placeholderTextColor="#999999"
              value={carModel}
              onChangeText={setCarModel}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Car Color</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Silver"
              placeholderTextColor="#999999"
              value={carColor}
              onChangeText={setCarColor}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>License Plate</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., ABC-1234"
              placeholderTextColor="#999999"
              value={licensePlate}
              onChangeText={setLicensePlate}
              autoCapitalize="characters"
            />
          </View>
        </View>

        {/* Info Note */}
        <View style={styles.infoNote}>
          <Text style={styles.infoText}>
            * Required fields must be filled to save changes
          </Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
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
    padding: 20,
    paddingBottom: 30,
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  optionalBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999999',
    backgroundColor: '#F5F5F5',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 16,
    lineHeight: 18,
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
  dropdownButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dropdownPlaceholder: {
    fontSize: 15,
    color: '#999999',
  },
  dropdownText: {
    fontSize: 15,
    color: '#333333',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#1E6BE8',
  },
  dropdownList: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dropdownItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownItemText: {
    fontSize: 15,
    color: '#333333',
  },
  infoNote: {
    backgroundColor: '#FFF9E6',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#FFA726',
  },
  infoText: {
    fontSize: 13,
    color: '#666666',
  },
  saveButton: {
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
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default EditProfileScreen;
