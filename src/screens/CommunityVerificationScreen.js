import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView, Alert } from 'react-native';

const CommunityVerificationScreen = ({ navigation }) => {
  const [uploadedImage, setUploadedImage] = useState(null);

  const handleUploadID = () => {
    // Simulate image picker
    // In a real app, you would use expo-image-picker
    Alert.alert(
      'Upload ID',
      'In a real app, this would open the image picker',
      [
        {
          text: 'Simulate Upload',
          onPress: () => {
            // Simulate an uploaded image
            setUploadedImage('https://via.placeholder.com/300x200.png?text=ID+Card');
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
  };

  const handleSubmit = () => {
    if (!uploadedImage) {
      Alert.alert('Error', 'Please upload your ID card first');
      return;
    }
    console.log('Submitting for verification');
    // Handle submission logic here
    navigation.navigate('VerificationStatus');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.content}>
        <Text style={styles.title}>Community Verification</Text>
        <Text style={styles.subtitle}>
          Upload your ID card to verify your community membership
        </Text>

        {/* Card Container */}
        <View style={styles.card}>
          {/* Upload Box */}
          {!uploadedImage ? (
            <TouchableOpacity style={styles.uploadBox} onPress={handleUploadID}>
              <View style={styles.uploadIcon}>
                <Text style={styles.uploadIconText}>📤</Text>
              </View>
              <Text style={styles.uploadText}>Upload ID Card</Text>
              <Text style={styles.uploadHint}>
                Tap to select image from gallery
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.previewContainer}>
              <Text style={styles.previewLabel}>Uploaded ID Card</Text>
              <View style={styles.imagePreview}>
                <Image
                  source={{ uri: uploadedImage }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
              </View>
              <TouchableOpacity style={styles.removeButton} onPress={handleRemoveImage}>
                <Text style={styles.removeButtonText}>Remove Image</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.changeButton} onPress={handleUploadID}>
                <Text style={styles.changeButtonText}>Change Image</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              !uploadedImage && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={!uploadedImage}
          >
            <Text style={styles.submitButtonText}>Submit for Verification</Text>
          </TouchableOpacity>

          {/* Info Text */}
          <Text style={styles.infoText}>
            Your ID will be reviewed by our team within 24-48 hours
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E6BE8',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  uploadBox: {
    width: '100%',
    height: 220,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#1E6BE8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FBFF',
    marginBottom: 24,
  },
  uploadIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EBF3FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadIconText: {
    fontSize: 30,
  },
  uploadText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E6BE8',
    marginBottom: 8,
  },
  uploadHint: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
  },
  previewContainer: {
    width: '100%',
    marginBottom: 24,
  },
  previewLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  imagePreview: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#1E6BE8',
    marginBottom: 16,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    width: '100%',
    height: 45,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FF5252',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  removeButtonText: {
    color: '#FF5252',
    fontSize: 16,
    fontWeight: '600',
  },
  changeButton: {
    width: '100%',
    height: 45,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E6BE8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeButtonText: {
    color: '#1E6BE8',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    width: '100%',
    height: 55,
    backgroundColor: '#1E6BE8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#1E6BE8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonDisabled: {
    backgroundColor: '#B0B0B0',
    shadowOpacity: 0.1,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  infoText: {
    fontSize: 13,
    color: '#999999',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default CommunityVerificationScreen;
