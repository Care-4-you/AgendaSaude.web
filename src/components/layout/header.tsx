"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { RiImageEditFill } from "react-icons/ri";

import logo from "@/assets/logo_agenda_saude.png";
import { default as LayoutContainer } from "@/components/layout/container";
import { NotificationBar } from "@/components/notification/notificacaoBar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover";
import { useAuth } from "@/hooks/auth";
import { Bell, Mails } from "lucide-react";

import { notification } from "@/shared/utils";

import useDialogChangePhoto from "./dialog-change-photo";
import useDialogLogin from "./dialog-login";
import useDialogRegister from "./dialog-register";

export default function Header() {
  const [openModal, setOpenModal] = useState(false);
  const [profilePopoverOpen, setProfilePopoverOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const { user, signOut } = useAuth();
  const { DialogComponent, handleOpenModal } = useDialogLogin();
  const { DialogComponentChangePhoto, handleOpenModalChangePhoto } =
    useDialogChangePhoto();
  const { DialogComponentRegister, handleOpenModalRegister } =
    useDialogRegister();

  // Fechar popover no scroll
  useEffect(() => {
    const handleScroll = () => {
      if (profilePopoverOpen || isNotificationsOpen) {
        setProfilePopoverOpen(false);
        setIsNotificationsOpen(false);
      }
    };

    if (profilePopoverOpen || isNotificationsOpen) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll);
    };
  }, [profilePopoverOpen, isNotificationsOpen]);

  const role = user?.role;
  const isAuthenticated = user && user.name && user.email;
  const accountPath =
    user?.role === "medico"
      ? "/dashboard/medico/my-account"
      : "/dashboard/my-account";

  return (
    <header className="fixed z-[9999] w-full bg-agenda-saude-purple-100 py-4">
      <LayoutContainer as="nav" className="flex items-center justify-between">
        <Link href="/">
          <Image
            alt="logo"
            src={logo}
            height={150}
            width={130}
            className="xs:w-[170px]"
          />
        </Link>
        <Link
          href="/sobre-nos"
          className="font-poppins text-base font-normal text-zinc-100 transition-colors hover:text-white md:text-lg"
        >
          Sobre nós
        </Link>
        <div className="flex items-center justify-between  gap-4">
          {!isAuthenticated ? (
            <div className="flex items-center">
              <Button
                size="sm"
                variant="link"
                className="font-poppins text-base font-normal text-zinc-100 hover:text-white hover:no-underline md:text-lg"
                onClick={handleOpenModal}
              >
                Entrar
              </Button>
              <Button
                size="sm"
                variant="link"
                className="font-poppins text-base font-normal text-zinc-100 hover:text-white hover:no-underline md:text-lg"
                onClick={handleOpenModalRegister}
              >
                Cadastrar
              </Button>
            </div>
          ) : (
            <>
              <div className="relative flex items-center justify-center gap-x-4  ">
                <Popover
                  open={isNotificationsOpen}
                  onOpenChange={setIsNotificationsOpen}
                >
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      size="sm"
                      className="relative flex gap-2 bg-transparent hover:bg-transparent"
                      aria-label="Notificações"
                    >
                      <p>Notificações</p>
                      <Bell />
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                        {notification[role].length}
                      </span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    id="notification-panel"
                    align="end"
                    sideOffset={16}
                    className=" w-screen border-none bg-transparent p-0 sm:w-[min(487px,calc(100vw))]"
                  >
                    <NotificationBar
                      onClose={() => setIsNotificationsOpen(false)}
                    />
                  </PopoverContent>
                </Popover>
                <Popover
                  open={profilePopoverOpen}
                  onOpenChange={setProfilePopoverOpen}
                >
                  <PopoverTrigger>
                    <Avatar className="h-12 w-12">
                      <AvatarImage
                        src={user.url}
                        alt="@shadcn"
                        className="object-centere object-cover"
                      />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </PopoverTrigger>
                  <PopoverContent className="mt-3 flex  max-w-60 flex-col space-y-3.5 border-none  bg-agenda-saude-green-100 ">
                    <div className="relative flex w-full items-center justify-center">
                      <Avatar className="h-28 w-28">
                        <AvatarImage
                          src={user.url}
                          alt="@shadcn"
                          className="object-centere object-cover"
                        />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        className=" absolute left-28 top-20 size-9 rounded-full"
                        onClick={handleOpenModalChangePhoto}
                      >
                        <RiImageEditFill size={22} className="text-slate-950" />
                      </Button>
                    </div>
                    <p className="text-white">Olá, {user.name}!</p>

                    <Link
                      href="/dashboard"
                      className="flex items-center justify-start gap-2 text-white hover:font-medium"
                    >
                      <MdOutlineSpaceDashboard size={22} />
                      <span>Painel</span>
                    </Link>
                    <Link
                      href={accountPath}
                      className="flex items-center justify-start gap-2 text-white hover:font-medium"
                    >
                      <CgProfile size={22} />
                      <span>Minha Conta</span>
                    </Link>
                    <Link
                      href={`${accountPath}/email-and-password`}
                      className="flex items-center justify-start gap-2 text-white hover:font-medium"
                    >
                      <Mails size={22} />
                      <span>Alterar e-mail e senha</span>
                    </Link>
                    <Button
                      type="button"
                      onClick={() => setOpenModal(true)}
                      className=" bg-agenda-saude-purple-100 font-poppins text-lg font-semibold text-agenda-saude-blue-100 hover:bg-agenda-saude-purple-100/90"
                    >
                      Sair
                    </Button>
                  </PopoverContent>
                </Popover>
              </div>
            </>
          )}
        </div>
      </LayoutContainer>
      <DialogComponent />
      <DialogComponentRegister />
      <DialogComponentChangePhoto />
      <Dialog
        open={openModal}
        defaultOpen={openModal}
        modal
        onOpenChange={setOpenModal}
      >
        <DialogContent className="max-w-2xl gap-6 rounded-2xl p-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2 text-center">
              <DialogTitle className="font-museo text-2xl font-bold text-agenda-saude-purple-200">
                Tem certeza que deseja sair?
              </DialogTitle>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setOpenModal(false);
                }}
                className="rounded-lg border border-slate-300 px-10 py-2.5 font-poppins text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Sim
              </button>

              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-agenda-saude-purple-100 px-10 py-2.5 font-poppins text-sm font-semibold text-white shadow-md transition-colors hover:bg-agenda-saude-purple-200 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
              >
                Não
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
