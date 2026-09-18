"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { SubmitHandler } from "react-hook-form";
import { LuEye, LuEyeOff } from "react-icons/lu";

import useDialogChangePhoto from "@/components/layout/dialog-change-photo";
import { RHFInput } from "@/components/RHFInput";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/auth";
import { ChevronLeft, Loader2 } from "lucide-react";

import { useChangeEmailAndPassword } from "./_hook/useEmailPassword";
import { ChangeEmailAndPasswordFormData } from "./_schema/Email-password-schema";
import { SuccessCheck } from "../../../../../components/ui/success-check";

export default function Page() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [openModal, setOpenModal] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const { changeEmailAndPasswordForm } = useChangeEmailAndPassword({
    initialValues: {
      email: user?.email || "",
      password: ""
    }
  });
  const { DialogComponentChangePhoto } = useDialogChangePhoto();

  const onSubmit: SubmitHandler<ChangeEmailAndPasswordFormData> = async (
    data
  ) => {
    console.log(data);
    setOpenModal(true);
  };
  
    const confirmAndCloseModal = () => {
    setIsConfirmed(true);
    const timer = setTimeout(() => {
      signOut();
    }, 1000);
    router.push("/signin");
    return () => clearTimeout(timer);
  };
  const backtoLogin = () => {
    setOpenModal((prev) => !prev);
    setIsConfirmed(false);
  };

  return (
    <>
      <div className="w-full flex-1 flex-col items-start p-8">
        <div className="flex w-full flex-col items-start gap-8">
          <Link
            href="/dashboard/medico"
            className="mb-6 flex  items-center gap-2 text-start font-semibold text-black transition-all hover:underline"
          >
            <ChevronLeft size={24} strokeWidth={4} />
            <h2 className=" w-full text-start  font-museo text-2xl font-semibold">
              Voltar
            </h2>
          </Link>
          <div className="flex w-full items-center justify-center">
            <div className=" relative  w-full rounded-md bg-agenda-saude-purple-300 ">
              <div className="absolute -top-10 left-1/2 flex h-20 w-80 -translate-x-1/2 transform items-center justify-center rounded-md bg-agenda-saude-green-100">
                <p className="text-2xl font-bold text-white">
                  Alterar e-mail e senha
                </p>
              </div>
              <form
                className="flex w-full flex-col items-center gap-4 p-20"
                onSubmit={changeEmailAndPasswordForm.handleSubmit(onSubmit)}
              >
                <fieldset className="grid w-full grid-cols-2 items-center gap-x-2  ">
                  <RHFInput<ChangeEmailAndPasswordFormData>
                    className="input-with-icon col-span-2 mb-2"
                    placeholder="Email"
                    label="Email*"
                    id="email"
                    type="text"
                    name="email"
                    control={changeEmailAndPasswordForm.control}
                  />

                  <div className="relative col-span-2">
                    <RHFInput<ChangeEmailAndPasswordFormData>
                      placeholder="Senha"
                      type={isShowPassword ? "text" : "password"}
                      label="Senha*"
                      id="password"
                      name="password"
                      control={changeEmailAndPasswordForm.control}
                    />

                    <span
                      className=" absolute right-4  top-[46px]  cursor-pointer"
                      onClick={() => setIsShowPassword((prev) => !prev)}
                    >
                      {isShowPassword ? (
                        <LuEye size={"1.25em"} />
                      ) : (
                        <LuEyeOff size={"1.25em"} />
                      )}
                    </span>
                  </div>
                </fieldset>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  className=" hover:bg-agenda-saude-green-200/90 bg-agenda-saude-green-100 font-poppins text-lg font-semibold text-agenda-saude-blue-100"
                >
                  Salvar
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <DialogComponentChangePhoto />

      
       <Dialog
              open={openModal}
              defaultOpen={openModal}
              modal
              onOpenChange={backtoLogin}
            >
              <DialogContent className="max-w-2xl gap-6 rounded-2xl p-8">
                {isConfirmed ? (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <SuccessCheck />
      
                    <DialogTitle className="font-museo text-2xl font-bold text-agenda-saude-purple-200">
                      Dados alterados com sucesso!
                    </DialogTitle>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2 text-center">
                      <DialogTitle className="font-museo text-2xl font-bold text-agenda-saude-purple-200">
                        Deseja realmente trocar seu e-mail e/ou sua senha?
                      </DialogTitle>
      
                      <DialogDescription className="font-poppins text-base text-slate-500">
                        Caso seja selecionado CONFIRMAR, você será obrigado a acessar
                        o sistema com os novos dados.
                      </DialogDescription>
                    </div>
      
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                      <button
                        type="button"
                        disabled={isConfirmed}
                        onClick={backtoLogin}
                        className="rounded-lg border border-slate-300 px-10 py-2.5 font-poppins text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Cancelar
                      </button>
      
                      <button
                        type="button"
                        disabled={isConfirmed}
                        onClick={confirmAndCloseModal}
                        className="flex items-center justify-center gap-2 rounded-lg bg-agenda-saude-purple-100 px-10 py-2.5 font-poppins text-sm font-semibold text-white shadow-md transition-colors hover:bg-agenda-saude-purple-200 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                      >
                        {isConfirmed && (
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                        )}
                        {isConfirmed ? "Confirmando..." : "Confirmar"}
                      </button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
    </>
  );
}
