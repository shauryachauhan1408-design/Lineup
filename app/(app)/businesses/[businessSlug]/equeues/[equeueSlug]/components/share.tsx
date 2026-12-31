"use client";

import { CopyIcon, DownloadIcon, ShareIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { QRCode } from "react-qrcode-logo";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ShareDialog({ shareUrl }: { shareUrl: string }) {
  const qrRef = useRef<QRCode | null>(null);
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="secondary">
            <ShareIcon />
            Share
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-xl">Share e-queue</DialogTitle>
          <DialogDescription>
            You can download the qr code or copy the share link directly
          </DialogDescription>
        </DialogHeader>
        <div className="mx-auto">
          <QRCode
            logoImage="/logo.svg"
            removeQrCodeBehindLogo
            ref={qrRef}
            value={shareUrl}
            size={160}
            qrStyle="dots"
          />
        </div>
        <DialogFooter>
          <Button
            variant="secondary"
            onClick={() => {
              window.navigator.clipboard.writeText(shareUrl);
              toast.success("Copy Success");
            }}
          >
            <CopyIcon /> Copy URL
          </Button>
          <Button
            onClick={() => {
              qrRef.current?.download("png", "Linup");
              toast.success("Download Success");
            }}
          >
            <DownloadIcon /> Download
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
