import React from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import { motion } from "https://esm.sh/framer-motion@11.3.19";
import {
  Image as ImageIcon,
  Mic,
  Video,
  ArrowRight,
  PlayCircle,
} from "https://esm.sh/lucide-react@0.408.0";

const steps = [
  {
    title: "Nuotrauka",
    text: "Ikeliama statine nuotrauka",
    icon: ImageIcon,
  },
  {
    title: "Audio irasas",
    text: "Pridedamas balsas arba sugeneruotas audio",
    icon: Mic,
  },
  {
    title: "Kalbantis video",
    text: "Sukuriamas video su kalbanciu avataru",
    icon: Video,
  },
];

function PhotoMock() {
  return React.createElement(
    "div",
    {
      className:
        "mx-auto h-44 w-36 rounded-[24px] border border-white/10 bg-gradient-to-b from-white/15 to-white/5 relative overflow-hidden",
    },
    React.createElement("div", {
      className:
        "absolute left-1/2 top-6 h-14 w-14 -translate-x-1/2 rounded-full bg-white/70",
    }),
    React.createElement("div", {
      className:
        "absolute left-1/2 top-20 h-20 w-24 -translate-x-1/2 rounded-[30px] bg-white/20",
    })
  );
}

function AudioMock() {
  const bars = Array.from({ length: 20 });
  return React.createElement(
    "div",
    {
      className:
        "flex h-24 items-end justify-center gap-1 rounded-[24px] border border-white/10 bg-white/5 p-4",
    },
    bars.map((_, i) =>
      React.createElement(motion.div, {
        key: i,
        className: "w-1.5 rounded-full bg-white/80",
        animate: { height: [12, 36 + (i % 5) * 6, 16] },
        transition: { duration: 1.2, repeat: Infinity, delay: i * 0.04 },
      })
    )
  );
}

function VideoMock() {
  return React.createElement(
    "div",
    { className: "rounded-[24px] border border-white/10 bg-white/5 p-4" },
    React.createElement(
      "div",
      {
        className:
          "relative flex h-48 items-center justify-center rounded-[18px] bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20",
      },
      React.createElement(
        "div",
        { className: "h-28 w-24 rounded-[22px] bg-white/10 relative" },
        React.createElement("div", {
          className:
            "absolute left-1/2 top-4 h-10 w-10 -translate-x-1/2 rounded-full bg-white/70",
        }),
        React.createElement(motion.div, {
          className:
            "absolute left-1/2 top-[3.5rem] h-1.5 w-6 -translate-x-1/2 rounded-full bg-white",
          animate: { scaleX: [1, 0.6, 1.2, 1] },
          transition: { duration: 1, repeat: Infinity },
        })
      ),
      React.createElement(
        "div",
        {
          className:
            "absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/30 px-3 py-2 text-sm text-white",
        },
        React.createElement(PlayCircle, { className: "h-4 w-4" }),
        " Video"
      )
    )
  );
}

function SimpleAvatarLandingPage() {
  return React.createElement(
    "div",
    { className: "min-h-screen bg-[#0a0f1f] text-white" },
    React.createElement(
      "section",
      { className: "mx-auto max-w-6xl px-6 py-20" },
      React.createElement(
        "div",
        { className: "text-center" },
        React.createElement(
          "p",
          {
            className:
              "inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70",
          },
          "Photo \u2192 Audio \u2192 Talking Avatar Video"
        ),
        React.createElement(
          "h1",
          { className: "mt-6 text-4xl font-semibold tracking-tight md:text-6xl" },
          "Nuo nuotraukos iki kalbancio avataro"
        ),
        React.createElement(
          "p",
          { className: "mx-auto mt-5 max-w-2xl text-lg text-white/65" },
          "Paprastas ir aiskus AI procesas: ikeliama nuotrauka, pridedamas audio irasas ir sugeneruojamas video su kalbanciu avataru."
        ),
        React.createElement(
          "a",
          {
            href: "#procesas",
            className:
              "mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 transition hover:bg-white/90",
          },
          "Perziureti procesa"
        )
      )
    ),
    React.createElement(
      "section",
      { id: "procesas", className: "mx-auto max-w-6xl px-6 py-12" },
      React.createElement(
        "div",
        { className: "grid gap-6 md:grid-cols-3 items-stretch" },
        steps.map((step, index) => {
          const Icon = step.icon;
          return React.createElement(
            "div",
            {
              key: step.title,
              className:
                "relative rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur",
            },
            React.createElement(
              "div",
              {
                className:
                  "mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10",
              },
              React.createElement(Icon, { className: "h-5 w-5" })
            ),
            React.createElement("h3", { className: "text-xl font-semibold" }, step.title),
            React.createElement(
              "p",
              { className: "mt-2 text-sm leading-6 text-white/65" },
              step.text
            ),
            React.createElement(
              "div",
              { className: "mt-6" },
              index === 0 ? React.createElement(PhotoMock) : null,
              index === 1 ? React.createElement(AudioMock) : null,
              index === 2 ? React.createElement(VideoMock) : null
            ),
            index < 2
              ? React.createElement(
                  "div",
                  {
                    className:
                      "hidden md:flex absolute -right-4 top-1/2 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0a0f1f]",
                  },
                  React.createElement(ArrowRight, { className: "h-4 w-4 text-white/70" })
                )
              : null
          );
        })
      )
    ),
    React.createElement(
      "section",
      { className: "mx-auto max-w-6xl px-6 py-20" },
      React.createElement(
        "div",
        { className: "grid gap-6 lg:grid-cols-2" },
        React.createElement(
          "div",
          { className: "rounded-[28px] border border-white/10 bg-white/5 p-8" },
          React.createElement("h2", { className: "text-2xl font-semibold" }, "Kaip tai veikia?"),
          React.createElement(
            "ul",
            { className: "mt-6 space-y-4 text-white/70" },
            React.createElement("li", null, "\u2022 Nuotraukos analize"),
            React.createElement("li", null, "\u2022 Lupu sinchronizacija su audio"),
            React.createElement("li", null, "\u2022 Veido animacija"),
            React.createElement("li", null, "\u2022 Galutinio video generavimas")
          )
        ),
        React.createElement(
          "div",
          { className: "rounded-[28px] border border-white/10 bg-white/5 p-8" },
          React.createElement("h2", { className: "text-2xl font-semibold" }, "Demo"),
          React.createElement(
            "div",
            { className: "mt-6 grid gap-4 md:grid-cols-2" },
            React.createElement(
              "div",
              { className: "rounded-[20px] border border-white/10 bg-black/20 p-4" },
              React.createElement(
                "p",
                { className: "mb-4 text-sm text-white/60" },
                "Input"
              ),
              React.createElement(PhotoMock),
              React.createElement(
                "div",
                { className: "mt-4" },
                React.createElement(AudioMock)
              )
            ),
            React.createElement(
              "div",
              { className: "rounded-[20px] border border-white/10 bg-black/20 p-4" },
              React.createElement(
                "p",
                { className: "mb-4 text-sm text-white/60" },
                "Output"
              ),
              React.createElement(VideoMock)
            )
          )
        )
      )
    ),
    React.createElement(
      "footer",
      { className: "border-t border-white/10 px-6 py-8 text-center text-sm text-white/45" },
      "AI Avatar Landing Page \u2022 Paprastas demonstracinis puslapis"
    )
  );
}

createRoot(document.getElementById("root")).render(React.createElement(SimpleAvatarLandingPage));
