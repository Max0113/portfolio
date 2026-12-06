import { toast } from "sonner";

import { profile } from "./data";

export async function copyEmail() {
  const email = profile.email;

  try {
    await navigator.clipboard.writeText(email);
    toast.success("Email copied", { description: email });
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
      toast.success("Email copied", { description: email });
      return true;
    } catch {
      toast.error("Couldn't copy the address", { description: email });
      return false;
    }
  }
}

export function mailtoHref(subject = "Hello Younes") {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
}

export function nowPlayingToast() {
  toast("Now playing", {
    description: "A very serious focus playlist. No skips allowed.",
    duration: 3200,
  });
}

export function nudgePhotoToast() {
  toast.info("Camera roll is empty", {
    description: "Every photo is a project screenshot in a trench coat.",
  });
}
