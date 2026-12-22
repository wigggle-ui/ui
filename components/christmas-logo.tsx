import { useId } from "react";

import { cn } from "@/lib/utils";

const SnowfallArt = () => {
  const id = useId().replaceAll(/[^a-zA-Z0-9]/gu, "");
  return (
    <svg
      viewBox="0 0 512 512"
      className="relative w-full transform-[translateZ(1px)]"
    >
      <clipPath id={`${id}-c1`}>
        <rect x="64" y="64" width="384" height="384" rx="80" />
      </clipPath>
      <g clipPath={`url(#${id}-c1)`}>
        <rect
          x="64"
          y="64"
          width="384"
          height="384"
          fill="var(--christmas-snowfall-green)"
        />
        <path
          fill="var(--christmas-snow)"
          d="M64 64H448V135Q420 140 404 118T356 118Q336 116 318 92Q300 80 282 108Q260 122 236 100Q212 80 196 106Q166 130 144 112Q118 130 108 148Q90 160 64 148Z"
        />
        <g fill="var(--christmas-pine)">
          <path
            d="M103 215L140 282H122L157 340H138L180 405H30L70 340H55L87 282H72Z"
            fill="var(--christmas-pine-dark)"
          />
        </g>
        <path
          className="part animate-twinkle"
          fill="var(--christmas-gold)"
          d="M103 189l8 17 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2Z"
        />
        <path
          fill="none"
          stroke="var(--christmas-snow)"
          strokeWidth="13"
          strokeLinecap="round"
          d="M80 277q12-12 24-2t24-3M70 320q14-12 28-2t30-2 26 0M137 365q12-10 22-2t20-3"
        />
        <path
          fill="var(--christmas-snow)"
          d="M64 448V400Q90 378 125 394T200 400Q230 425 270 411T345 416Q375 390 405 394T448 385V448Z"
        />
        <g fill="var(--christmas-snow)">
          <circle cx="109" cy="175" r="9" />
          <circle cx="410" cy="169" r="8" />
          <circle cx="404" cy="274" r="8" />
          <circle cx="388" cy="375" r="6" />
          <circle cx="323" cy="115" r="8" />
          <g>
            <circle className="animate-fall" cx="130" cy="120" r="6" />
            <circle
              className="animate-fall [animation-delay:-.6s]!"
              cx="220"
              cy="90"
              r="4"
            />
            <circle
              className="animate-fall [animation-delay:-1.3s]!"
              cx="290"
              cy="370"
              r="5"
            />
            <circle
              className="animate-fall [animation-delay:-1.8s]!"
              cx="385"
              cy="220"
              r="6"
            />
            <circle
              className="animate-fall [animation-delay:-.9s]!"
              cx="420"
              cy="320"
              r="4"
            />
            <circle
              className="animate-fall [animation-delay:-2.1s]!"
              cx="120"
              cy="240"
              r="4"
            />
          </g>
        </g>
      </g>
      <rect
        x="144"
        y="144"
        width="224"
        height="224"
        rx="40"
        fill="none"
        stroke="var(--christmas-cream)"
        strokeWidth="18"
      />
    </svg>
  );
};

const GiftArt = () => (
  <svg
    viewBox="0 0 512 512"
    className="relative w-full transform-[translateZ(1px)] overflow-visible"
  >
    <rect
      x="64"
      y="64"
      width="384"
      height="384"
      rx="80"
      fill="var(--christmas-gift-red)"
    />
    <path
      fill="var(--christmas-ribbon)"
      d="M227 64h42v384h-42zM64 243h384v42H64z"
    />
    <rect
      x="144"
      y="144"
      width="224"
      height="224"
      rx="40"
      fill="var(--christmas-gift-inner)"
      stroke="var(--christmas-snow)"
      strokeWidth="18"
    />
    <g fill="var(--christmas-gift-gold)">
      <path
        className="part animate-twinkle"
        d="M162 87q3 15 17 18-14 3-17 18-3-15-17-18 14-3 17-18Z"
      />
      <path
        className="part animate-twinkle [animation-delay:-.4s]!"
        d="M107 144q3 14 15 17-12 3-15 17-3-14-15-17 12-3 15-17Z"
      />
      <path
        className="part animate-twinkle [animation-delay:-.8s]!"
        d="M108 333q3 14 15 17-12 3-15 17-3-14-15-17 12-3 15-17Z"
      />
      <path
        className="part animate-twinkle [animation-delay:-.2s]!"
        d="M390 364q3 14 15 17-12 3-15 17-3-14-15-17 12-3 15-17Z"
      />
    </g>
    <g className="part animate-wiggle" fill="var(--christmas-red)">
      <path d="M395 110C360 30 305 40 308 90q3 30 87 20ZM400 115c70-45 100-5 80 35q-20 30-80-35Z" />
      <path
        fill="var(--christmas-bow-dark)"
        d="M390 120L298 200l35-2 7 27 62-95ZM398 122l20 108 18-20 20 12-33-105Z"
      />
      <rect
        x="377"
        y="92"
        width="44"
        height="40"
        rx="15"
        transform="rotate(30 399 112)"
        fill="var(--christmas-bow-bright)"
      />
    </g>
    <g className="animate-swing origin-[414px_226px]">
      <path d="M414 226l8 34" stroke="var(--christmas-brown)" strokeWidth="4" />
      <g transform="rotate(-17 430 300)">
        <path
          fill="var(--christmas-tag)"
          d="M416 250h28l20 24v64q0 9-9 9h-50q-9 0-9-9v-64Z"
        />
        <circle cx="430" cy="267" r="5" fill="var(--christmas-red-dark)" />
        <path
          fill="var(--christmas-pine-dark)"
          d="M430 279l17 24h-8l15 20h-19v12h-10v-12h-19l15-20h-8Z"
        />
      </g>
    </g>
  </svg>
);

const FairyLightsArt = () => {
  const id = useId().replaceAll(/[^a-zA-Z0-9]/gu, "");
  return (
    <svg
      viewBox="0 0 512 512"
      className="relative w-full transform-[translateZ(1px)]"
    >
      <rect
        x="64"
        y="64"
        width="384"
        height="384"
        rx="80"
        fill="var(--christmas-night)"
      />
      <rect
        x="144"
        y="144"
        width="224"
        height="224"
        rx="40"
        fill="none"
        stroke="var(--christmas-lights-gold)"
        strokeWidth="18"
        className="drop-shadow-md transition duration-500"
      />
      <g fill="var(--christmas-lights-gold)">
        <path
          className="part animate-twinkle"
          d="M386 98q4 18 20 22-16 4-20 22-4-18-20-22 16-4 20-22Z"
        />
        <path
          className="part animate-twinkle [animation-delay:-.6s]!"
          d="M106 219q3 14 15 17-12 3-15 17-3-14-15-17 12-3 15-17Z"
        />
        <circle cx="325" cy="94" r="4" />
        <circle cx="415" cy="169" r="5" />
        <circle cx="93" cy="317" r="4" />
        <circle cx="186" cy="409" r="3" />
      </g>
      <path
        fill="none"
        stroke="var(--christmas-wire-green)"
        strokeWidth="5"
        d="M64 150Q170 130 230 64M76 394Q145 355 220 383T352 386Q425 325 448 268"
      />
      {/* each bulb: place, then tilt; currentColor drives its glow */}
      <defs>
        <g id={`${id}-bulb`}>
          <rect
            x="-8"
            y="-4"
            width="16"
            height="12"
            rx="3"
            fill="var(--christmas-bulb-cap)"
          />
          <path fill="currentColor" d="M-12 8h24q4 36-12 36T-12 8Z" />
          <circle
            cx="-4"
            cy="18"
            r="4"
            fill="var(--christmas-snow)"
            opacity=".6"
          />
        </g>
      </defs>
      <g className="[&_use]:animate-blink [&_use]:drop-shadow-md [&_use]:transition">
        <g transform="translate(160 124) rotate(65)">
          <use href={`#${id}-bulb`} className="text-christmas-red" />
        </g>
        <g transform="translate(228 74) rotate(-20)">
          <use
            href={`#${id}-bulb`}
            className="text-christmas-gold [animation-delay:-.3s]!"
          />
        </g>
        <g transform="translate(182 116) rotate(-35)">
          <use
            href={`#${id}-bulb`}
            className="text-christmas-frost [animation-delay:-.6s]!"
          />
        </g>
        <g transform="translate(100 144) rotate(-8)">
          <use
            href={`#${id}-bulb`}
            className="text-christmas-gold [animation-delay:-.45s]!"
          />
        </g>
        <g transform="translate(142 367) rotate(20)">
          <use
            href={`#${id}-bulb`}
            className="text-christmas-red [animation-delay:-.6s]!"
          />
        </g>
        <g transform="translate(234 385) rotate(10)">
          <use href={`#${id}-bulb`} className="text-christmas-gold" />
        </g>
        <g transform="translate(346 388) rotate(-30)">
          <use
            href={`#${id}-bulb`}
            className="text-christmas-frost [animation-delay:-.3s]!"
          />
        </g>
        <g transform="translate(392 350) rotate(-60)">
          <use
            href={`#${id}-bulb`}
            className="text-christmas-gold [animation-delay:-.6s]!"
          />
        </g>
        <g transform="translate(426 303) rotate(160)">
          <use
            href={`#${id}-bulb`}
            className="text-christmas-red [animation-delay:-.45s]!"
          />
        </g>
      </g>
    </svg>
  );
};

const CandyCaneArt = () => {
  const id = useId().replaceAll(/[^a-zA-Z0-9]/gu, "");
  return (
    <svg
      viewBox="0 0 512 512"
      className="relative w-full transform-[translateZ(1px)] overflow-visible"
    >
      <rect
        x="64"
        y="64"
        width="384"
        height="384"
        rx="80"
        fill="var(--christmas-candy-green)"
      />
      <rect
        x="144"
        y="144"
        width="224"
        height="224"
        rx="40"
        fill="var(--christmas-candy-inner)"
      />
      <mask id={`${id}-ring`}>
        <rect
          x="144"
          y="144"
          width="224"
          height="224"
          rx="40"
          fill="none"
          stroke="var(--christmas-snow)"
          strokeWidth="22"
        />
      </mask>
      <g mask={`url(#${id}-ring)`}>
        <path fill="var(--christmas-candy-cream)" d="M0 0h512v512H0z" />
        <g transform="rotate(45 256 256)">
          <path
            className="animate-stripes"
            stroke="var(--christmas-candy-red)"
            strokeWidth="600"
            strokeDasharray="16 16"
            d="M-96 256H608"
          />
        </g>
      </g>
      <defs>
        <path
          id={`${id}-flake`}
          fill="none"
          stroke="var(--christmas-frost)"
          strokeWidth="4"
          strokeLinecap="round"
          d="M0-28V28M-24-14L24 14M-24 14L24-14M-8-25L0-18L8-25M-8 25L0 18L8 25M-26-4L-16-9L-18-20M26 4L16 9L18 20M-26 4L-16 9L-18 20M26-4L16-9L18-20"
        />
      </defs>
      <g transform="translate(108 123)">
        <use href={`#${id}-flake`} className="animate-turn" />
      </g>
      <g transform="translate(364 106)">
        <use href={`#${id}-flake`} className="animate-turn shimmer-reverse!" />
      </g>
      <g transform="translate(413 214) scale(.75)">
        <use href={`#${id}-flake`} className="animate-turn" />
      </g>
      <g transform="translate(99 318)">
        <use href={`#${id}-flake`} className="animate-turn shimmer-reverse!" />
      </g>
      <g transform="translate(196 397) scale(.7)">
        <use href={`#${id}-flake`} className="animate-turn" />
      </g>
      <g fill="var(--christmas-mint)" className="animate-blink">
        <circle cx="139" cy="90" r="5" />
        <circle cx="254" cy="87" r="4" />
        <circle cx="320" cy="94" r="5" />
        <circle cx="96" cy="212" r="6" />
        <circle cx="128" cy="383" r="5" />
        <circle cx="278" cy="405" r="4" />
      </g>
      <g className="part animate-wiggle" fill="var(--christmas-leaf-dark)">
        <path d="M392 412q-5-45 18-70l8 20 30-22-2 30 26 8-24 14 16 22-32-4-10 20Z" />
        <path d="M390 402q-35-26-70-8l18 12-24 24 30 2-4 28 25-15 18 18 8-30Z" />
      </g>
      <g fill="var(--christmas-berry-red)">
        <circle className="animate-hop" cx="367" cy="394" r="19" />
        <circle
          className="animate-hop [animation-delay:-.25s]!"
          cx="402"
          cy="385"
          r="19"
        />
        <circle
          className="animate-hop [animation-delay:-.5s]!"
          cx="391"
          cy="421"
          r="19"
        />
      </g>
    </svg>
  );
};

const TILES = [
  { Art: SnowfallArt, delay: "" },
  { Art: GiftArt, delay: "[animation-delay:5s]!" },
  {
    Art: FairyLightsArt,
    delay: "[animation-delay:10s]!",
  },
  { Art: CandyCaneArt, delay: "[animation-delay:15s]!" },
];

export const ChristmasLogo = ({
  className,
  ...props
}: React.ComponentProps<"figure">) => (
  <figure
    aria-label="Wigggle UI Christmas logo"
    className={cn("grid aspect-square w-10 max-w-full", className)}
    {...props}
  >
    {TILES.map(({ Art, delay }, index) => (
      <div
        key={Art.name}
        aria-hidden="true"
        className={cn(
          "animate-show invisible relative [grid-area:1/1] transform-3d",
          "motion-reduce:animate-none motion-reduce:**:animate-none!",
          index === 0 && "motion-reduce:visible",
          delay
        )}
      >
        <Art />
      </div>
    ))}
    <div
      aria-hidden="true"
      className="animate-floor h-5 w-7/10 translate-y-4 self-end justify-self-center rounded-full bg-black blur-lg [grid-area:1/1] motion-reduce:hidden"
    />
  </figure>
);
