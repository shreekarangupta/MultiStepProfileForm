import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DraftProfile, Profile } from '../types/profile';
import AsyncStorage from '@react-native-async-storage/async-storage';

//  State ka structure

interface ProfileState {
  profiles: Profile[];      // Final saved profiles
  draft: DraftProfile;      // Form ka temporary data
  loading: boolean;         // Submit ke time loader
}


//Initial State

const initialState: ProfileState = {
  profiles: [],
  draft: {
    fullName: '',
    email: '',
    age: '',
    city: '',
    state: '',
    country: '',
    avatar: undefined, // Image URI
  },
  loading: false,
};


//Async Storage Helpers

// Save all profiles to local storage
const saveProfilesToStorage = async (profiles: Profile[]) => {
  try {
    await AsyncStorage.setItem('profiles', JSON.stringify(profiles));
  } catch (e) {
    console.log('Error saving profiles: ', e);
  }
};

// Load profiles from local storage
const loadProfilesFromStorage = async (): Promise<Profile[]> => {
  try {
    const data = await AsyncStorage.getItem('profiles');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.log('Error loading profiles: ', e);
    return [];
  }
};

// Async Actions

// Submit (save) profile
export const submitProfile = createAsyncThunk<
  Profile,          // return type
  DraftProfile      // argument type
>(
  'profile/submit',
  async (draft) => {
    return new Promise<Profile>((resolve) => {
      setTimeout(() => {
        resolve({
          ...draft,
          id: Date.now().toString(), // unique id
        });
      }, 1000);
    });
  }
);

// Load profiles from storage on app start
export const loadProfiles = createAsyncThunk(
  'profile/loadProfiles',
  async () => {
    const profiles = await loadProfilesFromStorage();
    return profiles;
  }
);


//Slice


const profileSlice = createSlice({
  name: 'profile',
  initialState,

  reducers: {
   // Step form ke inputs save 

    updateDraft(state, action: PayloadAction<Partial<DraftProfile>>) {
      state.draft = {
        ...state.draft,
        ...action.payload,
      };
    },

   // Draft reset 

    resetDraft(state) {
      state.draft = initialState.draft;
    },

   // Profile delete 
    
   deleteProfile(state, action: PayloadAction<string>) {
      state.profiles = state.profiles.filter(
        (profile) => profile.id !== action.payload
      );
      saveProfilesToStorage(state.profiles); // storage update
    },

   //Edit ke liye draft load

    loadProfileForEdit(state, action: PayloadAction<Profile>) {
      state.draft = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
    //   Submit Profile 
      .addCase(submitProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles.push(action.payload);
        saveProfilesToStorage(state.profiles); // save to storage
        state.draft = initialState.draft;
      })

      /* ---- Load Profiles on App Start ---- */
      .addCase(loadProfiles.fulfilled, (state, action) => {
        state.profiles = action.payload;
      });
  },
});


// Exports


export const {
  updateDraft,
  resetDraft,
  deleteProfile,
  loadProfileForEdit,
} = profileSlice.actions;

export default profileSlice.reducer;
