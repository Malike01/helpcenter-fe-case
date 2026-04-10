import React from "react";
import Image from "next/image";
import { Headset } from "lucide-react";
import { TEXTS } from "@/constants";
import { QuestionIcon } from "@/assets/icons";

export function HelpCenterHero() {
  return (
    <div className="flex flex-col items-center text-center max-w-4xl mb-6">
      <div className="flex items-center justify-center mb-3">
        <Image
          src={QuestionIcon}
          alt="Question"
          width={60}
          height={60}
          className="object-contain drop-shadow-lg shadow-emerald-500/20"
        />
      </div>

      <h1 className="text-[26px] font-bold text-foreground mb-3">
        {TEXTS.helpCenter.welcome}
      </h1>
      <p className="text-muted-foreground text-[14px] leading-relaxed mb-5">
        {TEXTS.helpCenter.description}
      </p>

      <button className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20 hover:scale-[1.03] active:scale-[0.97]">
        <Headset className="w-5 h-5" />
        <span>{TEXTS.helpCenter.liveSupportBtn}</span>
      </button>
    </div>
  );
}
