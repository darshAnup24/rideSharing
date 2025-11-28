import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const CommunitySelectionScreen = ({ navigation }) => {
  const [selectedCommunity, setSelectedCommunity] = useState(null);

  const communities = [
    {
      id: 'college',
      name: 'College',
      icon: '🎓',
      description: 'Connect with students and faculty from your college',
      color: '#1E6BE8',
    },
    {
      id: 'workplace',
      name: 'Workplace',
      icon: '💼',
      description: 'Share rides with your colleagues and coworkers',
      color: '#4CAF50',
    },
    {
      id: 'hostel',
      name: 'Hostel',
      icon: '🏠',
      description: 'Travel together with your hostel mates',
      color: '#FF9800',
    },
  ];

  const handleSelectCommunity = (community) => {
    setSelectedCommunity(community.id);
  };

  const handleContinue = () => {
    if (!selectedCommunity) {
      Alert.alert('Select Community', 'Please select a community to continue');
      return;
    }

    const selected = communities.find(c => c.id === selectedCommunity);
    console.log('Selected community:', selected.name);
    
    // Navigate to verification or home based on flow
    navigation.navigate('CommunityVerification');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Choose Your Community</Text>
          <Text style={styles.subtitle}>
            Select the community you belong to for a safer and more trusted ride-sharing experience
          </Text>
        </View>

        {/* Community Cards */}
        <View style={styles.cardsContainer}>
          {communities.map((community) => (
            <TouchableOpacity
              key={community.id}
              style={[
                styles.communityCard,
                selectedCommunity === community.id && styles.communityCardSelected,
                selectedCommunity === community.id && { borderColor: community.color },
              ]}
              onPress={() => handleSelectCommunity(community)}
              activeOpacity={0.7}
            >
              {/* Selection Indicator */}
              {selectedCommunity === community.id && (
                <View style={[styles.selectedBadge, { backgroundColor: community.color }]}>
                  <Text style={styles.selectedIcon}>✓</Text>
                </View>
              )}

              {/* Icon */}
              <View style={[styles.iconContainer, { backgroundColor: `${community.color}15` }]}>
                <Text style={styles.communityIcon}>{community.icon}</Text>
              </View>

              {/* Content */}
              <View style={styles.cardContent}>
                <Text style={styles.communityName}>{community.name}</Text>
                <Text style={styles.communityDescription}>{community.description}</Text>
              </View>

              {/* Arrow */}
              <Text style={styles.cardArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ Why Community Matters?</Text>
          <Text style={styles.infoText}>
            • Travel with people from your trusted circle{'\n'}
            • Enhanced safety and security{'\n'}
            • Build connections within your community{'\n'}
            • Verified members only
          </Text>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedCommunity && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedCommunity}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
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
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    lineHeight: 22,
  },
  cardsContainer: {
    marginBottom: 24,
  },
  communityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    position: 'relative',
  },
  communityCardSelected: {
    borderWidth: 3,
    shadowOpacity: 0.15,
    elevation: 6,
  },
  selectedBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  selectedIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  communityIcon: {
    fontSize: 36,
  },
  cardContent: {
    flex: 1,
  },
  communityName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 6,
  },
  communityDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  cardArrow: {
    fontSize: 32,
    color: '#D0D0D0',
    marginLeft: 8,
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1E6BE8',
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  infoText: {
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
    borderTopColor: '#E0E0E0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  continueButton: {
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
  continueButtonDisabled: {
    backgroundColor: '#B0B0B0',
    shadowOpacity: 0.1,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default CommunitySelectionScreen;
