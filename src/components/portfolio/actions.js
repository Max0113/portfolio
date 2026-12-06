import { toast } from "sonner";

import { contact } from "./data";

export async function copyEmail(t) {
  const email = contact.email;
  const copiedTitle = t?.("actions.emailCopied") ?? "Email copied";
  const errorTitle =
    t?.("actions.copyError") ?? "Couldn’t copy the address";

  try {
    await navigator.clipboard.writeText(email);
    toast.success(copiedTitle, { description: email });
    return true;
  } catch {
    try {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "-9999px";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
      toast.success(copiedTitle, { description: email });
      return true;
    } catch {
      toast.error(errorTitle, { description: email });
      return false;
    }
  }
}

export function mailtoHref(subject = "Hello Younes") {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

export function nowPlayingToast(t) {
  toast(t("actions.nowPlayingTitle"), {
    description: t("actions.nowPlayingDescription"),
    duration: 3200,
  });
}

export function nudgePhotoToast(t) {
  toast.info(t("actions.photoTitle"), {
    description: t("actions.photoDescription"),
  });
}
