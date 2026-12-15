import React, { useState } from "react";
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
import { useDialogContext } from "@/contexts/DialogProvider";
import * as api from "@/lib/api";
import { Loader } from "lucide-react";
import { toast } from "sonner";
import { useAuthContext } from "@/contexts/AuthProvider";
import { useAcademicSessionStore } from "@/stores/academicSessions.store";

export default function AddAcademicSessionDialog() {
  const { openCreateAcademicSessionModal, setOpenCreateAcademicSessionModal } =
    useDialogContext();
  const { school } = useAuthContext();
  const { addAcademicSession, setAcademicSessions, academicSessions } =
    useAcademicSessionStore();

  const [submitting, setSubmitting] = useState(false);

  const [inputData, setInputData] = useState<api.CreateAcademicSessionDto>({
    name: "",
    endDate: "" as never as Date,
    schoolId: school?.id || "",
    startDate: "" as never as Date,
    status: "active",
  });

  const handleCreateAcademicSession = async () => {
    const { endDate, name, startDate, status } = inputData;
    if (!name || !startDate || !endDate || !status)
      return toast.error("Fill in all the fields");
    alert(school?.id);

    const access_token = localStorage.getItem("access_token");

    setSubmitting(true);

    const res = await api.academicSession.academicSessionControllerCreateV1({
      body: {
        ...inputData,
        startDate: new Date(inputData.startDate),
        endDate: new Date(inputData.endDate),
        schoolId: school!.id,
      },
      auth: access_token!,
    });

    if (res.error) {
      // handle error
      console.log(res.error);
      toast.error("Failed to create session", {
        description: res.error.message,
      });
    } else {
      toast.success("Academic Session created");
      if (res.data.status === "active")
        setAcademicSessions(
          academicSessions.map((a) => ({ ...a, status: "inactive" })),
        );
      addAcademicSession(res.data);
      setOpenCreateAcademicSessionModal(false)
    }
    setSubmitting(false);
  };

  return (
    <Dialog
      open={openCreateAcademicSessionModal}
      onOpenChange={(open) => setOpenCreateAcademicSessionModal(open)}
    >
      <form>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Academic Session</DialogTitle>
            <DialogDescription>
              Create a new school academic year calendar for Apex Royal College.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel>Session Name</FieldLabel>
              <Input
                type="text"
                placeholder="e.g 2025/2026"
                required
                value={inputData.name}
                onChange={(e) =>
                  setInputData((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Start Date</FieldLabel>
                <Input
                  type="date"
                  required
                  value={inputData.startDate as never as string}
                  onChange={(e) =>
                    setInputData((prev) => ({
                      ...prev,
                      startDate: e.target.value as never as Date,
                    }))
                  }
                />
              </Field>
              <Field>
                <FieldLabel>End Date</FieldLabel>
                <Input
                  type="date"
                  required
                  value={inputData.endDate as never as string}
                  onChange={(e) =>
                    setInputData((prev) => ({
                      ...prev,
                      endDate: e.target.value as never as Date,
                    }))
                  }
                />
              </Field>
            </div>
            <Field orientation="horizontal">
              <Checkbox
                name="active-session"
                id="active-session"
                checked={inputData.status === "active"}
                onCheckedChange={(v) =>
                  setInputData((prev) => ({
                    ...prev,
                    status: v ? "active" : "inactive",
                  }))
                }
              />
              <FieldLabel htmlFor="active-session">
                Set immediately as current active session
              </FieldLabel>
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
              disabled={submitting}
              onClick={handleCreateAcademicSession}
            >
              {submitting && <Loader className="animate-spin" />} Create
              Academic session
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
