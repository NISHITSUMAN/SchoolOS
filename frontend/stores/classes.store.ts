import { ClassResponseDto } from "@/lib/api";
import { create } from "zustand";

interface ClassStore {
  classes: ClassResponseDto[];
  addClass: (class_: ClassResponseDto) => void;
  setClasses: (classes: ClassResponseDto[]) => void;
  updateClass: (id: string, class_: Partial<ClassResponseDto>) => void;
  deleteClass: (id: string) => void;
}

export const useClassStore = create<ClassStore>()((set) => ({
  classes: [],
  addClass: (class_) =>
    set((state) => ({
      classes: [...state.classes, class_],
    })),
  setClasses: (classes) => set({ classes }),
  updateClass: (id, class_) =>
    set((state) => ({
      classes: state.classes.map((existingClass) =>
        existingClass.id === id
          ? { ...existingClass, ...class_ }
          : existingClass,
      ),
    })),
  deleteClass: (id) =>
    set((state) => ({
      classes: state.classes.filter((class_) => class_.id !== id),
    })),
}));
