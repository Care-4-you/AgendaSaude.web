"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/hooks/auth";
import { X } from "lucide-react";

import { notification } from "@/shared/utils";

export type UserType = "USER" | "paciente" | "medico";

export type Notification = {
  id: number;
  title: string;
  mensagem: string;
  confimation: boolean;
};

export type Notifications = Record<UserType, Notification[]>;

// const notifications: Notification[] = [
//   {
//     id: 1,
//     type: 'like',
//     name: 'Marina Costa',
//     action: 'Solicitação de vínculo',
//     detail: 'A clínica Vitalize pediu que você se adicionasse ao seu quadro de pacientes. Você aprova?',
//     time: 'há 2 min',
//     unread: true,
//     avatar: '/placeholder-user.jpg',
//     fallback: 'MC',
//   },
//   {
//     id: 2,
//     type: 'comment',
//     name: 'Rafael Lima',
//     action: 'comentou na sua foto',
//     detail: 'Que lugar lindo! Precisamos voltar juntos.',
//     time: 'há 18 min',
//     unread: true,
//     avatar: '/placeholder-user.jpg',
//     fallback: 'RL',
//   },
//   {
//     id: 3,
//     type: 'friend',
//     name: 'Camila Mendes',
//     action: 'aceitou sua solicitação de amizade',
//     detail: 'Agora vocês são amigos.',
//     time: 'há 1 h',
//     unread: true,
//     avatar: '/placeholder-user.jpg',
//     fallback: 'CM',
//   },
//   {
//     id: 4,
//     type: 'gift',
//     name: 'Clube de Viagens',
//     action: 'publicou uma nova atualização',
//     detail: 'Confira as melhores praias para visitar este verão.',
//     time: 'há 3 h',
//     unread: false,
//     avatar: '/placeholder-user.jpg',
//     fallback: 'CV',
//   },
// ]

export function NotificationBar({ onClose }: { onClose: () => void }) {
  const { user } = useAuth();
  const [readIds, setReadIds] = useState<number[]>([]);
  const visibleNotifications = notification[user?.role];

  function markAsRead(id: number) {
    setReadIds((current) =>
      current.includes(id) ? current : [...current, id]
    );
  }

  return (
    <section
      className="notification-panel w-full overflow-hidden bg-[#78b5a4] px-5 pb-8 pt-5 text-black shadow-2xl"
      aria-label="Central de notificações"
    >
      <header className="flex items-center justify-between pb-8">
        <h1 className="text-[24px] font-bold tracking-tight">Notificações</h1>
        <Button
          variant="ghost"
          size="icon"
          className="size-9 rounded-full text-black hover:bg-black/5"
          aria-label="Fechar notificações"
          onClick={onClose}
        >
          <X data-icon="inline-start" strokeWidth={1.5} />
        </Button>
      </header>
      <ScrollArea className="h-[calc(100vh-150px)] max-h-[650px] pr-1">
        <div className="flex flex-col gap-2">
          {visibleNotifications.map((item) => {
            const isRead = readIds.includes(item.id);
            return (
              <article
                key={item.id}
                className={`relative rounded-xl bg-[#d1e0dc] px-[18px] py-5 transition-opacity ${isRead ? "opacity-60" : ""}`}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 size-7 rounded-full text-black hover:bg-black/5"
                  aria-label={`Fechar notificação de ${item.title}`}
                  onClick={() => markAsRead(item.id)}
                >
                  <X data-icon="inline-start" strokeWidth={1.5} />
                </Button>
                <h2 className="pr-8 text-[16px] font-bold leading-6">
                  {item.title}
                </h2>
                <p className="mt-2 max-w-[360px] text-[13px] leading-[1.25]">
                  {item.mensagem}
                </p>
                {item.confimation === true ? (
                  <div className="mt-3 flex justify-end gap-2">
                    <Button
                      variant="secondary"
                      className="h-9 rounded-md bg-white px-7 text-sm font-normal text-black hover:bg-white/80"
                      onClick={() => markAsRead(item.id)}
                    >
                      Não
                    </Button>
                    <Button
                      className="h-9 rounded-md bg-[#073254] px-7 text-sm font-normal text-white hover:bg-[#073254]/90"
                      onClick={() => markAsRead(item.id)}
                    >
                      Sim
                    </Button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </ScrollArea>
    </section>
  );
}
