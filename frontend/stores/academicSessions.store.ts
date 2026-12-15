import { AcademicSessionResponseDto } from "@/lib/api";
import { create } from "zustand";

interface AcademicSessionStore {
  academicSessions: AcademicSessionResponseDto[];
  addAcademicSession: (session: AcademicSessionResponseDto) => void;
  setAcademicSessions: (sessions: AcademicSessionResponseDto[]) => void;
  updateAcademicSession: (
    id: string,
    session: Partial<AcademicSessionResponseDto>,
  ) => void;
  deleteAcademicSession: (id: string) => void;
}

export const useAcademicSessionStore = create<AcademicSessionStore>()(
  (set) => ({
    academicSessions: [],
    addAcademicSession: (session) =>
      set((state) => ({
        academicSessions: [...state.academicSessions, session],
      })),
    setAcademicSessions: (sessions) => set({ academicSessions: sessions }),
    updateAcademicSession: (id, session) =>
      set((state) => ({
        academicSessions: state.academicSessions.map((s) =>
          s.id === id ? { ...s, ...session } : s,
        ),
      })),
    deleteAcademicSession: (id) =>
      set((state) => ({
        academicSessions: state.academicSessions.filter((s) => s.id !== id),
      })),
  }),
);
