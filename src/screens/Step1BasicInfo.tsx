import React from 'react';
import { View, Text, TextInput, Button, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateDraft } from '../redux/profileslice';
import { RootState } from '../redux/store';
import * as ImagePicker from 'expo-image-picker';

export default function Step1BasicInfo({ navigation }: any) {
  const dispatch = useDispatch();
  const draft = useSelector((state: RootState) => state.profile.draft);

  const pickImage = async () => {
    console.log('Pick image clicked');

    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert('Gallery permission required');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      dispatch(updateDraft({ avatar: result.assets[0].uri }));
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Step 1: Basic Info</Text>

      {/* 🔥 IMAGE PICK BUTTON */}
      <Button title="Pick Profile Image" onPress={pickImage} />

      {draft.avatar && (
        <Image
          source={{ uri: draft.avatar }}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            marginVertical: 10,
            alignSelf: 'center',
          }}
        />
      )}

      <TextInput
        placeholder="Full Name"
        value={draft.fullName}
        onChangeText={(text) =>
          dispatch(updateDraft({ fullName: text }))
        }
        style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
      />

      <TextInput
        placeholder="Email"
        value={draft.email}
        onChangeText={(text) =>
          dispatch(updateDraft({ email: text }))
        }
        style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
      />

      <TextInput
        placeholder="Age"
        keyboardType="numeric"
        value={draft.age}
        onChangeText={(text) =>
          dispatch(updateDraft({ age: text }))
        }
        style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
      />

      <Button
        title="Next"
        onPress={() => navigation.navigate('Step2')}
      />
    </View>
  );
}
