import { AcademicTermResponseDto } from "@/lib/api";
import { create } from "zustand";

interface AcademicTermStore {
  academicTerms: AcademicTermResponseDto[];
  addAcademicTerm: (session: AcademicTermResponseDto) => void;
  setAcademicTerms: (models: AcademicTermResponseDto[]) => void;
  updateAcademicTerm: (
    id: string,
    term: Partial<AcademicTermResponseDto>,
  ) => void;
  deleteAcademicTerm: (id: string) => void;
}

export const useAcademicTermStore = create<AcademicTermStore>()((set) => ({
  academicTerms: [],
  addAcademicTerm: (term) =>
    set((state) => ({
      academicTerms: [...state.academicTerms, term],
    })),
  setAcademicTerms: (term) => set({ academicTerms: term }),
  updateAcademicTerm: (id, term) =>
    set((state) => ({
      academicTerms: state.academicTerms.map((t) =>
        t.id === id ? { ...t, ...term } : t,
      ),
    })),
  deleteAcademicTerm: (id) =>
    set((state) => ({
      academicTerms: state.academicTerms.filter((t) => t.id !== id),
    })),
}));
