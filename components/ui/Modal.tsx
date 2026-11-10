"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/Button";

export const Modal = ({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
      <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-card bg-white p-6 shadow-card">
        <Dialog.Title className="font-display text-xl font-semibold text-ink">{title}</Dialog.Title>
        {description ? <Dialog.Description className="mt-2 text-sm leading-6 text-muted">{description}</Dialog.Description> : null}
        <div className="mt-5">{children}</div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
}) => (
  <Modal open={open} onOpenChange={onOpenChange} title={title} description={description}>
    <div className="flex flex-col gap-3">
      <Button
        onClick={() => {
          onConfirm();
          onOpenChange(false);
        }}
      >
        {confirmLabel}
      </Button>
      <Button variant="secondary" onClick={() => onOpenChange(false)}>
        Keep editing
      </Button>
    </div>
  </Modal>
);
