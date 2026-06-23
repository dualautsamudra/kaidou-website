"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageToggle() {
  const locale = useLocale();

  const router = useRouter();
  const pathname = usePathname();

  function changeLanguage() {
    const nextLocale = locale === "id" ? "jp" : "id";

    const newPath = pathname.replace(
      `/${locale}`,
      `/${nextLocale}`
    );

    router.push(newPath);
  }

  return (
    <button
      onClick={changeLanguage}
      className="
        rounded-lg
        border
        border-border
        bg-background
        px-3
        py-2
        text-sm
        font-medium
        transition
        hover:bg-muted
      "
    >
      {locale === "id" ? "ID | JP" : "JP | ID"}
    </button>
  );
}