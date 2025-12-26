"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getUserToken } from "@/app/Helpers/getUserToken";
import { signOut } from "next-auth/react";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(6, "Current password is required"),
    password: z.string().min(6, "New password must be at least 6 characters"),
    rePassword: z.string().min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

type ChangePasswordFields = z.infer<typeof changePasswordSchema>;

export default function ChangePassword() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ChangePasswordFields>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
  });

  async function onSubmit(values: ChangePasswordFields) {
    setIsLoading(true);

    const token = await getUserToken();

    if (!token) {
      toast.error("You must be logged in");
      setIsLoading(false);
      return;
    }

    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
      {
        method: "PUT",
        headers: {
          token: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: values.currentPassword,
          password: values.password,
          rePassword: values.rePassword,
        }),
      }
    ).catch((error) => {
      toast.error(error.message);
      setIsLoading(false);
      return null;
    });

    if (!res) return;

    const data = await res.json();

    if (!res.ok) {
      const errorDetail =
        data.errors?.msg ||
        data.message ||
        "Invalid current password or weak new password";
      toast.error(errorDetail);
      setIsLoading(false);
      return;
    }

    toast.success("Password updated successfully");
    form.reset();
    setIsLoading(false);

    setTimeout(() => {
      signOut({ callbackUrl: "/login" });
    }, 2000);
  }
  return (
    <>
      <div className="flex min-h-[75vh] items-center justify-center">
        <Card className="w-full max-w-md p-6">
          <h1 className="text-2xl font-bold text-center mb-6 text-primary">
            Change Password
          </h1>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rePassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm New Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Change Password"
                )}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </>
  );
}
