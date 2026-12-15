"use client";
// export const instant = false
import { Button } from "@/components/ui/button";
import { Calendar, CheckCircle, Ellipsis, Plus, Trash } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { useDialogContext } from "@/contexts/DialogProvider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import * as api from "@/lib/api";
import { useAcademicSessionStore } from "@/stores/academicSessions.store";
import { useAcademicTermStore } from "@/stores/academicTerms.store";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

function getErrorMessage(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return error instanceof Error ? error.message : "Please try again.";
}

export default function Session() {
  const [activeTab, setActiveTab] = useState("academic-sessions");
  const { academicSessions, setAcademicSessions } = useAcademicSessionStore();
  const { academicTerms, setAcademicTerms } = useAcademicTermStore();

  const [isLoading, setIsLoading] = useState(true);
  const [loadErrors, setLoadErrors] = useState<{
    sessions: string | null;
    terms: string | null;
  }>({ sessions: null, terms: null });
  const [loadAttempt, setLoadAttempt] = useState(0);

  const { setOpenCreateAcademicSessionModal, setOpenCreateAcademicTermModal } =
    useDialogContext();

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      setLoadErrors({ sessions: null, terms: null });

      try {
        const accessToken = localStorage.getItem("access_token");
        if (!accessToken) {
          throw new Error("Your session has expired. Please sign in again.");
        }

        const [sessionResult, termResult] = await Promise.allSettled([
          api.academicSession.academicSessionControllerFindAllV1({
            auth: accessToken,
          }),
          api.academicTerm.academicTermControllerFindAllV1({
            auth: accessToken,
          }),
        ]);
        const sessionError =
          sessionResult.status === "rejected"
            ? getErrorMessage(sessionResult.reason)
            : sessionResult.value.error
              ? getErrorMessage(sessionResult.value.error)
              : null;
        const termError =
          termResult.status === "rejected"
            ? getErrorMessage(termResult.reason)
            : termResult.value.error
              ? getErrorMessage(termResult.value.error)
              : null;

        if (sessionError) {
          setAcademicSessions([]);
        } else {
          setAcademicSessions(
            sessionResult.status === "fulfilled"
              ? (sessionResult.value.data ?? [])
              : [],
          );
        }

        if (termError) {
          setAcademicTerms([]);
        } else {
          setAcademicTerms(
            termResult.status === "fulfilled"
              ? (termResult.value.data ?? [])
              : [],
          );
        }

        setLoadErrors({ sessions: sessionError, terms: termError });

        if (sessionError) {
          toast.error("Unable to load academic sessions", {
            description: sessionError,
          });
        }
        if (termError) {
          toast.error("Unable to load academic terms", {
            description: termError,
          });
        }
      } catch (error) {
        const message = getErrorMessage(error);
        setAcademicSessions([]);
        setAcademicTerms([]);
        setLoadErrors({ sessions: message, terms: message });
        toast.error("Unable to load sessions and terms", {
          description: message,
        });
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, [loadAttempt, setAcademicSessions, setAcademicTerms]);

  const isSessionsTab = activeTab === "academic-sessions";
  const currentData = isSessionsTab ? academicSessions : academicTerms;
  const currentError = isSessionsTab ? loadErrors.sessions : loadErrors.terms;

  return (
    <div className="p-10">
      <div className="md:flex gap-4 rounded-md justify-between relative isolate mb-3">
        <div>
          <h1 className="text-black text-2xl font-semibold">
            Sessions & Academic Terms
          </h1>
          <p className="text-xs text-gray-500">
            Configure academic years, resumption schedules and define the active
            institutional term
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setOpenCreateAcademicSessionModal(true)}>
            <Plus /> New session
          </Button>
          <Button
            variant="outline"
            onClick={() => setOpenCreateAcademicTermModal(true)}
          >
            <Plus /> New Term
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v)}>
        <TabsList>
          <TabsTrigger value={"academic-sessions"}>
            Academic Sessions ({academicSessions.length})
          </TabsTrigger>
          <TabsTrigger value={"school-terms"}>
            School Terms ({academicTerms.length})
          </TabsTrigger>
        </TabsList>

        <Input
          type="search"
          placeholder={`Search ${activeTab} (e.g. 2024/2025)...`}
          className="my-5 w-100"
        />

        <div className="w-full mx-auto">
          <div className="w-full bg-white rounded-lg border border-zinc-200 shadow-2xs overflow-hidden">
            <div className="grid grid-cols-15 hover:bg-zinc-100/50 bg-emerald-50/20 px-6 py-3 border-b border-zinc-200 text-xs font-semibold text-emerald-800/80 tracking-wider">
              <div className="col-span-4 text-zinc-400">
                {activeTab === "academic-sessions"
                  ? "Session Name"
                  : "Term Name"}
              </div>
              <div className="col-span-3 text-zinc-400">Start Date</div>
              <div className="col-span-3 text-zinc-400">End Date</div>
              <div className="col-span-3 text-zinc-400">Status</div>
              <div className="col-span-2 text-zinc-400 text-right">Actions</div>
            </div>

            <div className="divide-y divide-zinc-200">
              {isLoading ? (
                Array.from({ length: 4 }, (_, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-12 items-center px-6 py-5"
                  >
                    <div className="col-span-4 flex items-center gap-2.5">
                      <Skeleton className="h-4 w-4" />
                      <Skeleton className="h-4 w-40" />
                    </div>
                    <div className="col-span-3">
                      <Skeleton className="h-4 w-24" />
                    </div>
                    <div className="col-span-3">
                      <Skeleton className="h-4 w-24" />
                    </div>
                    <div className="col-span-2 flex justify-end">
                      <Skeleton className="h-8 w-8" />
                    </div>
                  </div>
                ))
              ) : currentError ? (
                <div className="px-6 py-8 text-center">
                  <p className="text-sm text-zinc-600">{currentError}</p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => setLoadAttempt((attempt) => attempt + 1)}
                  >
                    Try again
                  </Button>
                </div>
              ) : currentData.length === 0 ? (
                <p className="px-6 py-8 text-center text-sm text-zinc-500">
                  No {isSessionsTab ? "academic sessions" : "academic terms"}{" "}
                  yet.
                </p>
              ) : (
                currentData.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-15 items-center px-6 py-5 hover:bg-zinc-50/80 transition-colors"
                  >
                    <div className="col-span-4 flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-zinc-600" />
                      <span className="text-xs font-medium text-zinc-800">
                        {item.name}
                      </span>
                    </div>
                    <div className="col-span-3">
                      <span className="text-xs text-zinc-600">
                        {new Date(item.startDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="col-span-3">
                      <span className="text-xs text-zinc-600">
                        {new Date(item.endDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="col-span-3">
                      <Badge
                        variant={
                          item.status === "active" ? "default" : "secondary"
                        }
                        className="capitalize"
                      >
                        {item.status}
                      </Badge>
                    </div>

                    <div className="col-span-2 flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger>
                          <button className="w-8 h-8 rounded-md hover:bg-zinc-100 flex items-center justify-center text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer">
                            <Ellipsis className="w-4 h-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className={"w-fit"}>
                          {item.status !== "active" && (
                            <DropdownMenuItem>
                              <CheckCircle /> Set as current
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem variant="destructive">
                            <Trash /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
