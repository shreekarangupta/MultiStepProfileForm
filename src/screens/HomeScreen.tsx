import React, { useEffect } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import {
  deleteProfile,
  loadProfileForEdit,
  resetDraft,
  loadProfiles, // 🔹 load from AsyncStorage on app start
} from '../redux/profileslice';

export default function HomeScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const profiles = useSelector((state: RootState) => state.profile.profiles);

  // 🔹 Load profiles from AsyncStorage on app start
  useEffect(() => {
    dispatch(loadProfiles() as any);
  }, []);

  return (
    <View style={styles.container}>
      <Button
        title="+ Add Profile"
        onPress={() => {
          dispatch(resetDraft());
          navigation.navigate('Step1');
        }}
      />

      <FlatList
        data={profiles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ marginTop: 12, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Avatar */}
            {item.avatar ? (
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, { backgroundColor: '#ddd' }]} />
            )}

            {/* Profile Info */}
            <Text style={styles.name}>{item.fullName}</Text>
            <Text style={styles.email}>{item.email}</Text>
            <Text style={styles.age}>Age: {item.age}</Text>
            <Text style={styles.address}>
              {item.city}, {item.state}, {item.country}
            </Text>

            {/* Buttons */}
            <View style={styles.row}>
              <Button
                title="Edit"
                onPress={() => {
                  dispatch(loadProfileForEdit(item));
                  navigation.navigate('Step1');
                }}
              />
              <Button
                title="Delete"
                color="red"
                onPress={() => dispatch(deleteProfile(item.id))}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    padding: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#fefefe',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  email: {
    color: '#555',
    marginBottom: 4,
  },
  age: {
    color: '#555',
    marginBottom: 4,
  },
  address: {
    color: '#555',
    marginBottom: 6,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginTop: 8,
  },
});
