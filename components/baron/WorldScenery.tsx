import { cn } from "@/lib/utils";
import { FunComputer } from "@/components/baron/FunComputer";

/** Background world art. `quiet` drops trail + foreground props that collide with page CTAs. */
export const WorldScenery = ({ className, quiet = false }: { className?: string; quiet?: boolean }) => (
  <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
    <img
      src="/baron/scenery/sun.svg"
      alt=""
      decoding="async"
      className={cn("absolute right-[8%] top-[8%] size-[min(120px,18vw)]", !quiet && "baron-bounce-soft")}
    />
    <img
      src="/baron/scenery/cloud-1.svg"
      alt=""
      decoding="async"
      className="absolute left-[6%] top-[13%] h-16 w-36 opacity-90"
    />
    {!quiet ? (
      <img
        src="/baron/scenery/cloud-1.svg"
        alt=""
        decoding="async"
        className="absolute left-[40%] top-[5%] h-16 w-36 opacity-80"
      />
    ) : null}
    <img
      src="/baron/scenery/cloud-2.svg"
      alt=""
      decoding="async"
      className="absolute right-[18%] top-[18%] h-16 w-40 opacity-85"
    />
    <img
      src="/baron/scenery/hill-distant.svg"
      alt=""
      decoding="async"
      className="absolute bottom-[10%] left-[-12%] h-[55%] w-[70%] max-w-none object-cover"
    />
    <img
      src="/baron/scenery/hill-meadow.svg"
      alt=""
      decoding="async"
      className="absolute bottom-[8%] right-[-8%] h-[58%] w-[72%] max-w-none object-cover"
    />
    <img
      src="/baron/scenery/shore.svg"
      alt=""
      decoding="async"
      className="absolute bottom-0 left-[-10%] h-[38%] w-[120%] max-w-none object-cover"
    />
    {!quiet ? (
      <img
        src="/baron/scenery/trail.svg"
        alt=""
        decoding="async"
        className="absolute bottom-[6%] left-0 h-[22%] w-full max-w-none object-contain"
      />
    ) : null}
    <img
      src="/baron/scenery/tree-1.svg"
      alt=""
      decoding="async"
      className="absolute bottom-[28%] left-2 h-[22%] w-auto"
    />
    <img
      src="/baron/scenery/tree-1.svg"
      alt=""
      decoding="async"
      className="absolute bottom-[24%] right-4 h-[22%] w-auto"
    />
    {!quiet ? (
      <img
        src="/baron/scenery/tree-2.svg"
        alt=""
        decoding="async"
        className="absolute bottom-[14%] right-[10%] h-[16%] w-auto"
      />
    ) : null}
    {!quiet ? (
      <>
        <img
          src="/baron/scenery/flower.svg"
          alt=""
          decoding="async"
          className="baron-bounce-soft absolute bottom-[8%] left-[8%] h-14 w-auto"
        />
        <img
          src="/baron/scenery/flower.svg"
          alt=""
          decoding="async"
          className="baron-bounce-soft absolute bottom-[8%] right-[20%] h-14 w-auto [animation-delay:0.8s]"
        />
        <div className="pointer-events-auto absolute bottom-[8%] left-[12%] md:left-[14%]">
          <FunComputer size="md" />
        </div>
        <img
          src="/baron/devices/mouse.svg"
          alt=""
          decoding="async"
          className="absolute bottom-[6%] right-[14%] size-14 md:size-16"
        />
      </>
    ) : null}
  </div>
);
