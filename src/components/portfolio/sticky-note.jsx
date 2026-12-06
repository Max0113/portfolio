"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { cn } from "cn";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { useLanguage } from "./i18n";

function TodoRow({ item, onToggle }) {
  const labelRef = useRef(null);
  const isFirstRender = useRef(true);

  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }

      gsap.fromTo(
        labelRef.current,
        { opacity: 0.45 },
        {
          opacity: 1,
          duration: 0.24,
          ease: "power2.out",
          overwrite: true,
        },
      );
    },
    { dependencies: [item.done] },
  );

  return (
    <Field
      orientation="horizontal"
      className="items-start gap-2.5"
      data-done={item.done ? "true" : undefined}
    >
      <Checkbox
        id={`todo-${item.id}`}
        name={`todo-${item.id}`}
        checked={item.done}
        onCheckedChange={(checked) => onToggle(item.id, checked === true)}
        className={cn(
          "mt-px size-[14px] rounded-[3.5px] border-mac-ink/25 bg-white/70",
          "data-checked:border-mac-blue data-checked:bg-mac-blue data-checked:text-white",
          "focus-visible:ring-mac-blue/30",
        )}
      />
      <FieldLabel
        htmlFor={`todo-${item.id}`}
        className={cn(
          "w-full flex-1 cursor-pointer pe-2 text-[13.5px] leading-[1.3] font-normal tracking-[-0.006em] text-mac-ink/90 transition-colors",
          item.done &&
            "text-mac-ink/90 line-through decoration-mac-ink/40",
        )}
      >
        <span ref={labelRef} className="block">
          {item.label}
        </span>
      </FieldLabel>
    </Field>
  );
}

export function StickyNote() {
  const { t, content } = useLanguage();
  const [overrides, setOverrides] = useState({});

  const items = content.todos.map((item) => ({
    ...item,
    done: overrides[item.id] ?? item.done,
  }));

  const handleToggle = (id, done) => {
    setOverrides((current) => ({ ...current, [id]: done }));
  };

  return (
    <Card
      data-anim="sticky"
      role="group"
      aria-labelledby="todo-note-title"
      className={cn(
        "sticky-note relative z-20 w-full gap-0 rounded-[6px] bg-mac-sticky py-0 text-mac-ink ring-1 ring-black/[0.045]",
      )}
    >
      <CardHeader className="px-5 pt-5 pb-0">
        <CardTitle
          id="todo-note-title"
          className="text-[13.5px] font-semibold tracking-[-0.01em] text-mac-ink"
        >
          {t("sticky.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-5 pt-3 pb-[18px]">
        <FieldSet>
          <FieldLegend className="sr-only">{t("sticky.listLabel")}</FieldLegend>
          <FieldGroup className="gap-[3px]">
            {items.map((item) => (
              <TodoRow key={item.id} item={item} onToggle={handleToggle} />
            ))}
          </FieldGroup>
        </FieldSet>
      </CardContent>
    </Card>
  );
}
