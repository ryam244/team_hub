import * as SecureStore from "expo-secure-store";

export const kv = {
  async get(key: string) {
    return SecureStore.getItemAsync(key);
  },

  async set(key: string, value: string) {
    await SecureStore.setItemAsync(key, value);
  },

  async remove(key: string) {
    await SecureStore.deleteItemAsync(key);
  },
};
