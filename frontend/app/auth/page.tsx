"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Info, Loader, LogIn, PlusCircle } from "lucide-react";
import Image from "next/image";
import * as api from "@/lib/api";
import { SignupDto } from "@/lib/api";
import { SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

function AuthPage() {
  const router = useRouter();
  const [registerFormData, setRegisterFormData] = useState<SignupDto>({
    address: "",
    adminFirstName: "",
    adminLastName: "",
    email: "",
    ministryAccreditationNumber: "",
    motto: "",
    name: "",
    password: "",
    phoneNumber: "",
  });
  const [loginFormData, setLoginFormData] = useState<api.LoginDto>({
    email: "",
    password: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e: SubmitEvent) => {
    e.preventDefault();
    setSubmitting(true);
    if (registerFormData.password !== confirmPassword)
      return toast.error("Passwords does not match");

    const res = await api.auth.authControllerSignupV1({
      body: registerFormData,
    });
    if (res.error) {
      console.log(res.error);
      toast.error("Unable to register", {
        description: res.error.message,
      });
    } else {
      localStorage.setItem("access_token", res.data.access_token);
      toast.success("School Created successfully");
      router.push("/dashboard/admin");
    }
    setSubmitting(false);
  };

  const handleLogin = async (e: SubmitEvent) => {
    e.preventDefault();
    setSubmitting(true);

    console.log(loginFormData);

    const res = await api.auth.authControllerLoginV1({
      body: loginFormData,
    });
    if (res.error) {
      console.log(res.error);
      toast.error("Unable to login", {
        description: res.error.message,
      });
    } else {
      localStorage.setItem("access_token", res.data.access_token);
      toast.success("Login Successfully");
      router.push("/dashboard/admin");
    }
    setSubmitting(false);
  };
  return (
    <div className="flex w-full justify-center bg-[#fcfdfe] py-20">
      <div className="w-[40%] space-y-5">
        <div className="flex flex-col item-center justify-center text-center">
          <Image
            src={"/logo.png"}
            alt="SchoolOS Logo"
            className="mx-auto"
            width={50}
            height={50}
          />
          <h1 className="text-2xl font-bold">SchoolOS Multi-School Platform</h1>
          <p>Institution Onboarding & School Management</p>
        </div>
        <div className="border bg-white p-3 rounded-2xl">
          <Tabs defaultValue={"login"}>
            <TabsList className={"w-full"}>
              <TabsTrigger value={"login"}>
                <LogIn /> Portal Signin
              </TabsTrigger>
              <TabsTrigger value={"register"}>
                <PlusCircle /> Register Your School
              </TabsTrigger>
            </TabsList>
            <TabsContent value={"login"}>
              <form action="" onSubmit={handleLogin}>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Email Address or Admission Number</FieldLabel>
                    <Input
                      type="text"
                      placeholder="Enter your email address or admission number"
                      value={loginFormData.email}
                      onChange={(e) =>
                        setLoginFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Password</FieldLabel>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      value={loginFormData.password}
                      onChange={(e) =>
                        setLoginFormData((prev) => ({
                          ...prev,
                          password: e.target.value,
                        }))
                      }
                    />
                  </Field>
                  <Field>
                    <div className="bg-[#f9fbfd] rounded-2xl p-3 flex gap-2">
                      <Info />
                      <p className="text-xs text-[#64738a]">
                        <span className="font-semibold">
                          Account Access Notice
                        </span>
                        : Students, Teachers, and Parents receive login
                        credentials directly from their school administrator. If
                        you represent a new school, switch to{" "}
                        <span className="font-semibold">
                          Register Your School
                        </span>{" "}
                        to create your school portal.
                      </p>
                    </div>
                  </Field>
                  <Field>
                    <Button type="submit" disabled={submitting}>
                      {submitting ? (
                        <Loader className="animate-spin" />
                      ) : (
                        <CheckCircle />
                      )}
                      Login
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            </TabsContent>
            <TabsContent value={"register"}>
              <form action="" onSubmit={handleRegister}>
                <FieldGroup>
                  <FieldGroup>
                    <p className="font-semibold border-b">1. School Details</p>

                    <Field>
                      <FieldLabel>Official School Name *</FieldLabel>
                      <Input
                        type="text"
                        placeholder="Enter the official school name"
                        required
                        value={registerFormData.name}
                        onChange={(e) =>
                          setRegisterFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel>School Code (Acronym) *</FieldLabel>
                        <Input
                          type="text"
                          placeholder="Enter the school code or acronym"
                          defaultValue="BFA"
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Motto / Tagline</FieldLabel>
                        <Input
                          type="text"
                          placeholder="Enter the school motto or tagline"
                          required
                          value={registerFormData.motto}
                          onChange={(e) =>
                            setRegisterFormData((prev) => ({
                              ...prev,
                              motto: e.target.value,
                            }))
                          }
                        />
                      </Field>
                      <Field>
                        <FieldLabel>City / Municipality *</FieldLabel>
                        <Input
                          type="text"
                          placeholder="Enter the city or municipality"
                          defaultValue="Ikeja"
                        />
                      </Field>
                      <Field>
                        <FieldLabel>State / Province *</FieldLabel>
                        <Input
                          type="text"
                          placeholder="Enter the state or province"
                          defaultValue="Lagos"
                        />
                      </Field>
                    </div>
                    <Field>
                      <FieldLabel>Campus Address (Optional)</FieldLabel>
                      <Input
                        type="text"
                        placeholder="Enter the campus address"
                        value={registerFormData.address}
                        onChange={(e) =>
                          setRegisterFormData((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }))
                        }
                      />
                    </Field>
                  </FieldGroup>
                  <FieldGroup>
                    <p className="font-semibold border-b">
                      2. School Administrator Account (You)
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel>Administrator First Name *</FieldLabel>
                        <Input
                          type="text"
                          placeholder="Enter the administrator's first name"
                          required
                          value={registerFormData.adminFirstName}
                          onChange={(e) =>
                            setRegisterFormData((prev) => ({
                              ...prev,
                              adminFirstName: e.target.value,
                            }))
                          }
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Administrator Last Name *</FieldLabel>
                        <Input
                          type="text"
                          placeholder="Enter the administrator's last name"
                          required
                          value={registerFormData.adminLastName}
                          onChange={(e) =>
                            setRegisterFormData((prev) => ({
                              ...prev,
                              adminLastName: e.target.value,
                            }))
                          }
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Official Email Address *</FieldLabel>
                        <Input
                          type="email"
                          placeholder="Enter the official email address"
                          required
                          value={registerFormData.email}
                          onChange={(e) =>
                            setRegisterFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Phone Number</FieldLabel>
                        <Input
                          type="tel"
                          placeholder="Enter the phone number"
                          required
                          value={registerFormData.phoneNumber}
                          onChange={(e) =>
                            setRegisterFormData((prev) => ({
                              ...prev,
                              phoneNumber: e.target.value,
                            }))
                          }
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Admin Password *</FieldLabel>
                        <Input
                          type="password"
                          placeholder="Create an admin password"
                          value={registerFormData.password}
                          onChange={(e) =>
                            setRegisterFormData((prev) => ({
                              ...prev,
                              password: e.target.value,
                            }))
                          }
                        />
                      </Field>
                      <Field>
                        <FieldLabel>Confirm Password *</FieldLabel>
                        <Input
                          type="password"
                          placeholder="Confirm your admin password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                      </Field>
                    </div>
                  </FieldGroup>
                  <Field>
                    <Button type="submit" disabled={submitting}>
                      {submitting ? (
                        <Loader className="animate-spin" />
                      ) : (
                        <CheckCircle />
                      )}{" "}
                      Register School & Enter Admin Dashboard
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
