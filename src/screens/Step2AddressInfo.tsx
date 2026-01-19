import React from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateDraft } from '../redux/profileslice';
import { RootState } from '../redux/store';

export default function Step2AddressInfo({ navigation }: any) {
  const dispatch = useDispatch();
  const draft = useSelector((state: RootState) => state.profile.draft);

  const handleNext = () => {
    if (!draft.city || !draft.state || !draft.country) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    navigation.navigate('Step3');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="City"
        style={styles.input}
        value={draft.city}
        onChangeText={(text) => dispatch(updateDraft({ city: text }))}
      />

      <TextInput
        placeholder="State"
        style={styles.input}
        value={draft.state}
        onChangeText={(text) => dispatch(updateDraft({ state: text }))}
      />

      <TextInput
        placeholder="Country"
        style={styles.input}
        value={draft.country}
        onChangeText={(text) => dispatch(updateDraft({ country: text }))}
      />

      <Button title="Back" onPress={() => navigation.goBack()} />
      <Button title="Next" onPress={handleNext} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
    borderRadius: 5,
  },
});
