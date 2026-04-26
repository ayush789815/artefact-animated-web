import ShuffleText from "./ShuffleText";

interface SuptitleProps {
  left: string;
  number: string;
  right?: string;
}

export default function Suptitle({ left, number, right }: SuptitleProps) {
  return (
    <div className="relative flex justify-between items-start px-[var(--margin)] mb-[4rem] md:mb-[6rem] body-12">
      <div className="flex gap-x-[10px] items-center">
        <span className="w-[6px] h-[6px] bg-white -mt-[2px]" />
        <ShuffleText text={left} />
      </div>
      <div className="text-white/60">
        <ShuffleText text={number} />
      </div>
      {right && (
        <div>
          <ShuffleText text={right} />
        </div>
      )}
    </div>
  );
}
