import React, { useEffect, useState } from "react";
import { Outlet, useSearchParams } from "react-router";
import { CircleCheck, Clock, Link2Off } from "lucide-react";
import AuthModalLayout from "@/components/auth/AuthModalLayout";
import { Button } from "@/components/common";
import authService from "@/api/services/authService";
import { isDocumentType } from "@/components/auth/identityDocuments";
import { useLanguage, type TranslationKey } from "@/i18n/LanguageContext";

type LinkState = "checking" | "open" | "approved" | "received" | "invalid";

const MESSAGES = {
  approved: { icon: CircleCheck, title: "docs.link.approvedTitle", body: "docs.link.approvedBody" },
  received: { icon: Clock, title: "docs.link.receivedTitle", body: "docs.link.receivedBody" },
  invalid: { icon: Link2Off, title: "docs.link.invalidTitle", body: "docs.link.invalidBody" },
} as const;

// Wraps the pages opened from a "please re-upload" email: the upload form is only shown while a new
// document is still needed. The server applies the same rule when a file is sent.
const ReuploadLinkGate: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [state, setState] = useState<LinkState>("checking");
  const [documentType, setDocumentType] = useState<string | null>(null);

  useEffect(() => {
    authService
      .getReuploadLinkStatus(token)
      .then((status) => {
        setDocumentType(status.documentType);
        setState(status.needsDocument ? "open" : status.isApproved ? "approved" : "received");
      })
      // If the check itself fails, show the form; the server still decides when a file is sent.
      .catch((error) => setState(error.response?.status === 403 ? "invalid" : "open"));
  }, [token]);

  if (state === "open") return <Outlet />;

  if (state === "checking") {
    return (
      <AuthModalLayout title={t("docs.reuploadTitle")}>
        <p className="py-16 text-sm text-[#6F5D9E]">{t("docs.link.checking")}</p>
      </AuthModalLayout>
    );
  }

  const { icon: Icon, title, body } = MESSAGES[state];
  const document = isDocumentType(documentType)
    ? t(`docs.${documentType}` as TranslationKey)
    : t("docs.link.document");

  return (
    <AuthModalLayout title={t("docs.reuploadTitle")}>
      <div className="flex flex-col items-center gap-4 px-4 py-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F7F4FF] text-primary">
          <Icon className="h-8 w-8" />
        </div>
        <p className="text-lg font-semibold text-primary-text">{t(title)}</p>
        <p className="max-w-md text-sm text-[#6F5D9E]">{t(body, { document })}</p>
        <Button
          variant="secondary"
          size="large"
          className="mt-4 w-full max-w-md rounded-full bg-primary text-white hover:bg-[#4A1F6B]"
          onClick={() => {
            window.location.href = `${import.meta.env.VITE_PORTAL_URL}/auth/login`;
          }}
        >
          <span className="font-semibold">{t("pending.goToPortal")}</span>
        </Button>
      </div>
    </AuthModalLayout>
  );
};

export default ReuploadLinkGate;
