import React from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { submitProfile } from '../redux/profileslice';
import { Image } from 'react-native';


export default function Step3Summary({ navigation }: any) {
  const dispatch = useDispatch();
  const { draft, loading } = useSelector((state: RootState) => state.profile);

  {draft.avatar && (
  <Image
    source={{ uri: draft.avatar }}
    style={{ width: 120, height: 120, borderRadius: 60, marginBottom: 10 }}
  />
)}

  const handleSubmit = async () => {
    await dispatch(submitProfile(draft) as any);
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text>Full Name: {draft.fullName}</Text>
      <Text>Email: {draft.email}</Text>
      <Text>Age: {draft.age}</Text>
      <Text>City: {draft.city}</Text>
      <Text>State: {draft.state}</Text>
      <Text>Country: {draft.country}</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Submit" onPress={handleSubmit} />
      )}

      <Button title="Edit" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
});
