import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "bg-twiga-cream-dark animate-pulse rounded-lg motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
