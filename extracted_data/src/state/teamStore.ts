import { create } from "zustand";
import { kv } from "../data/storage/kv";

type TeamState = {
  selectedTeamId: string | null; // null = hydrate前
  setTeam: (teamId: string) => Promise<void>;
  clearTeam: () => Promise<void>;
  hydrate: () => Promise<void>;
};

const KEY = "selectedTeamId";

export const useTeamStore = create<TeamState>((set) => ({
  selectedTeamId: null,

  setTeam: async (teamId) => {
    set({ selectedTeamId: teamId });
    await kv.set(KEY, teamId);
  },

  clearTeam: async () => {
    set({ selectedTeamId: "" });
    await kv.remove(KEY);
  },

  hydrate: async () => {
    const v = await kv.get(KEY);
    set({ selectedTeamId: v ?? "" });
  },
}));
