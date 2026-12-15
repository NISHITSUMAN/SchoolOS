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
import { useDialogContext } from "@/contexts/DialogProvider";
import { CreateAcademicTermDto } from "@/lib/api";
import { useAcademicSessionStore } from "@/stores/academicSessions.store";
import { useAcademicTermStore } from "@/stores/academicTerms.store";
import * as api from "@/lib/api";
import React, { useState } from "react";
import { toast } from "sonner";
import { Loader } from "lucide-react";

export default function AddAcademicTermDialog() {
  const { openCreateAcademicTermModal, setOpenCreateAcademicTermModal } =
    useDialogContext();
  const { academicSessions } = useAcademicSessionStore();

  const { academicTerms, setAcademicTerms, addAcademicTerm } =
    useAcademicTermStore();
  const [submitting, setSubmitting] = useState(false);

  const [inputData, setInputData] = useState<CreateAcademicTermDto>({
    academicSessionId: "",
    endDate: "" as never as Date,
    name: "",
    startDate: "" as never as Date,
    status: "active",
  });

  const handleCreateAcademicTerm = async () => {
    const { endDate, name, startDate, status, academicSessionId } = inputData;
    if (!name || !startDate || !endDate || !status || !academicSessionId)
      return toast.error("Fill in all the fields");

    console.log(academicSessionId)
    const access_token = localStorage.getItem("access_token");

    setSubmitting(true);

    const res = await api.academicTerm.academicTermControllerCreateV1({
      body: {
        ...inputData,
        startDate: new Date(inputData.startDate),
        endDate: new Date(inputData.endDate),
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
        setAcademicTerms(
          academicTerms.map((a) => ({ ...a, status: "inactive" })),
        );
      addAcademicTerm(res.data);
      setOpenCreateAcademicTermModal(false);
    }
    setSubmitting(false);
  };

  return (
    <Dialog
      open={openCreateAcademicTermModal}
      onOpenChange={(open) => setOpenCreateAcademicTermModal(open)}
    >
      <form>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Academic Term</DialogTitle>
            <DialogDescription>
              Define dates and resumption periods for a term within a session.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel>Academic Session</FieldLabel>
              <Select
                items={academicSessions.map((a) => ({
                  label: a.name,
                  value: a.id,
                }))}
                value={inputData.academicSessionId}
                onValueChange={(value) =>
                  setInputData((prev) => ({
                    ...prev,
                    academicSessionId: value || "",
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select academic session" />
                </SelectTrigger>
                <SelectContent>
                  {academicSessions.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Term Name</FieldLabel>
              <Select
                value={inputData.name}
                onValueChange={(value) =>
                  setInputData((prev) => ({
                    ...prev,
                    name: value || "",
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select term name" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={"First Term"}>First Term</SelectItem>
                  <SelectItem value={"Second Term"}>Second Term</SelectItem>
                  <SelectItem value={"Third Term"}>Third Term</SelectItem>
                </SelectContent>
              </Select>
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
                name="active-term"
                id="active-term"
                checked={inputData.status === "active"}
                onCheckedChange={(checked) =>
                  setInputData((prev) => ({
                    ...prev,
                    status: checked ? "active" : "inactive",
                  }))
                }
              />
              <FieldLabel htmlFor="active-term">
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
              onClick={handleCreateAcademicTerm}
            >
              {submitting && <Loader className="animate-spin" />} Create Add
              Term
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
