import AsyncStorage from '@react-native-async-storage/async-storage';
import create from 'zustand';
import {persist} from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      authToken: null,
      itenaryList: [],
      filters: '',
      setAuthToken: value =>
        set(state => ({
          ...state,
          authToken: value,
        })),
      setItenaryList: value =>
        set(state => ({
          ...state,
          itenaryList: value,
        })),
      setFilters: value =>
        set(state => ({
          ...state,
          filters: value,
        })),
    }),
    {
      name: 'answer-storage', // unique name
      getStorage: () => AsyncStorage, // (optional) by default the 'localStorage' is used
    },
  ),
);
