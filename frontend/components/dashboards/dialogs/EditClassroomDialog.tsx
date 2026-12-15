"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthContext } from "@/contexts/AuthProvider";
import { useDialogContext } from "@/contexts/DialogProvider";
import * as api from "@/lib/api";
import { StaffResponseDto } from "@/lib/api";
import { useAcademicSessionStore } from "@/stores/academicSessions.store";
import { useClassStore } from "@/stores/classes.store";
import { Loader } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type SelectData<T extends string = string> = {
  label: string;
  value: T;
};

type ClassLevel = NonNullable<api.UpdateClassDto["class"]>;
type ClassArm = NonNullable<api.UpdateClassDto["classArm"]>;

const classLevel: SelectData<ClassLevel>[] = [
  { label: "Grade 1", value: "grade_1" },
  { label: "Grade 2", value: "grade_2" },
  { label: "Grade 3", value: "grade_3" },
  { label: "Grade 4", value: "grade_4" },
  { label: "Grade 5", value: "grade_5" },
  { label: "Grade 6", value: "grade_6" },
  { label: "Grade 7", value: "grade_7" },
  { label: "Grade 8", value: "grade_8" },
  { label: "Grade 9", value: "grade_9" },
  { label: "Grade 10", value: "grade_10" },
  { label: "Grade 11", value: "grade_11" },
  { label: "Grade 12", value: "grade_12" },
];

const classArm: SelectData<ClassArm>[] = [
  { label: "Gold", value: "gold" },
  { label: "Silver", value: "silver" },
  { label: "Blue", value: "blue" },
  { label: "Diamond", value: "diamond" },
  { label: "Pearl", value: "pearl" },
];

type ClassroomFormData = Omit<api.UpdateClassDto, "class" | "classArm"> & {
  class: ClassLevel | "";
  classArm: ClassArm | "";
};

const isClassLevel = (value: string): value is ClassLevel =>
  classLevel.some((option) => option.value === value);

const isClassArm = (value: string): value is ClassArm =>
  classArm.some((option) => option.value === value);

export default function EditClassroomDialog() {
  const { openEditClassRoomModal, setOpenEditClassRoomModal } =
    useDialogContext();
  const {} = useAcademicSessionStore();
  const { school } = useAuthContext();
  const { updateClass, classes } = useClassStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [inputData, setInputData] = useState<ClassroomFormData>({
    class: "",
    classArm: "",
    classCapacity: 0,
    roomLocation: "",
    staffId: "",
  });

  useEffect(() => {
    const classDetails = classes.find((c) => c.id === openEditClassRoomModal);

    if (!classDetails) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInputData({
      class: classDetails.class,
      classArm: classDetails.classArm,
      classCapacity: classDetails.classCapacity,
      roomLocation: classDetails.roomLocation,
      staffId: classDetails.staffId,
    });
  }, [classes, openEditClassRoomModal, school]);

  const [teachers, setTeachers] = useState<StaffResponseDto[]>([]);

  useEffect(() => {
    const load = async () => {
      const access_token = localStorage.getItem("access_token");
      const teacherRes = await api.staff.staffControllerFindAllV1({
        auth: access_token!,
      });
      if (teacherRes.data) {
        setTeachers(teacherRes.data);
      } else {
        toast.error("Unable to load teachers", {
          description: teacherRes.error.message,
        });
      }
    };
    load();
  }, []);

  const handleSubmit = async () => {
    if (
      !inputData.classArm ||
      !inputData.class ||
      !inputData.classCapacity ||
      !inputData.staffId
    )
      return toast.error("Fill in all fields");
    setIsSubmitting(true);

    const access_token = localStorage.getItem("access_token");

    const res = await api.class_.classControllerUpdateV1({
      auth: access_token!,
      body: {
        class: inputData.class,
        classArm: inputData.classArm,
        classCapacity: inputData.classCapacity,
        roomLocation: inputData.roomLocation,
        staffId: inputData.staffId,
      },
      path: {
        id: openEditClassRoomModal,
      },
    });

    if (res.data) {
      toast.success("Class updated");
      updateClass(openEditClassRoomModal, res.data);
      setOpenEditClassRoomModal("");
    } else {
      toast.error("Unable to update class", { description: res.error.message });
    }
    setIsSubmitting(false);
  };

  return (
    <Dialog
      open={openEditClassRoomModal !== ""}
      onOpenChange={(open) =>
        setOpenEditClassRoomModal(open ? openEditClassRoomModal : "")
      }
    >
      <form>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Classroom</DialogTitle>
            <DialogDescription>
              Combine a class level and arm, assign a form master, and define
              classroom capacity.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Class Level</FieldLabel>
                <Select
                  items={classLevel.map((c) => c)}
                  value={inputData.class}
                  onValueChange={(value) => {
                    if (value && isClassLevel(value)) {
                      setInputData((prev) => ({ ...prev, class: value }));
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classLevel.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Arm</FieldLabel>
                <Select
                  items={classArm.map((c) => c)}
                  value={inputData.classArm}
                  onValueChange={(value) => {
                    if (value && isClassArm(value)) {
                      setInputData((prev) => ({ ...prev, classArm: value }));
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select arm" />
                  </SelectTrigger>
                  <SelectContent>
                    {classArm.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <Field>
              <FieldLabel>Class / Form Teacher</FieldLabel>
              <Select
                items={teachers.map((t) => ({
                  label: `${t.user.firstName} ${t.user.lastName}`,
                  value: t.id,
                }))}
                value={inputData.staffId}
                onValueChange={(value) =>
                  setInputData((prev) => ({
                    ...prev,
                    staffId: value || "",
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Appoint a teacher" />
                </SelectTrigger>
                <SelectContent>
                  {teachers.map((t) => (
                    <SelectItem value={t.id} key={t.id}>
                      {t.user.firstName} {t.user.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Seat Capacity (Students)</FieldLabel>
              <Input
                type="number"
                placeholder="e.g 30"
                value={inputData.classCapacity}
                onChange={(event) =>
                  setInputData((prev) => ({
                    ...prev,
                    classCapacity: Number(event.target.value),
                  }))
                }
              />
            </Field>
            <Field>
              <FieldLabel>Room Location</FieldLabel>
              <Input
                type="text"
                value={inputData.roomLocation}
                onChange={(event) =>
                  setInputData((prev) => ({
                    ...prev,
                    roomLocation: event.target.value,
                  }))
                }
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant={"outline"}>
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              onClick={handleSubmit}
            >
              {isSubmitting && <Loader className="animate-spin" />} Edit Class
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
