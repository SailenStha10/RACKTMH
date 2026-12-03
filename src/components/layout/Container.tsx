import * as React from "react";
import { cn } from "@/lib/utils";

function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[96rem] px-4 sm:px-6 lg:px-10 2xl:px-14",
        className,
      )}
      {...props}
    />
  );
}

export { Container };
