import { twMerge } from "tailwind-merge";

const move = "transition-[translate,scale,opacity] duration-500 ease-in-out";

function ArrowCircle({ className, arrowClassName }) {
  return (
    <span
      aria-hidden="true"
      className={twMerge(
        "absolute top-0 flex size-12 items-center justify-center overflow-hidden rounded-full ring-1 ring-inset ring-current/60",
        move,
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={twMerge("size-4", move, arrowClassName)}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}

function SwapButton({
  children,
  className = "",
  pillClassName = "",
  circleClassName = "",
  ...props
}) {
  return (
    <button
      type="button"
      className={twMerge(
        "group relative inline-flex h-12 cursor-pointer overflow-hidden rounded-full border-0 bg-transparent p-0 pr-12 font-jakarta text-sm font-bold text-white shadow-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current",
        className
      )}
      {...props}
    >
      {/* Lingkaran kiri */}
      <ArrowCircle
        className={twMerge(
          "left-0 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100",
          circleClassName
        )}
        arrowClassName="-translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0"
      />

      {/* Tombol teks */}
      <span
        className={twMerge(
          "flex h-full items-center whitespace-nowrap rounded-full px-8 ring-1 ring-inset ring-current/60 group-hover:translate-x-12",
          move,
          pillClassName
        )}
      >
        {children}
      </span>

      {/* Lingkaran kanan */}
      <ArrowCircle
        className={twMerge(
          "right-0 group-hover:scale-0 group-hover:opacity-0",
          circleClassName
        )}
        arrowClassName="group-hover:translate-x-4 group-hover:translate-y-4"
      />
    </button>
  );
}

export default SwapButton;