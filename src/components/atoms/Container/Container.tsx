import { ReactNode } from "react"
import { cn } from "../../../utils/utils"

type ContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  children: ReactNode,
}

/**
 * Container
 * @param children of the Container
 * @param className is the spaces separated string which has user-written tailwind classes
 * @returns Container component
 */
const Container = ({children, className, ...props}: ContainerProps) => {
  return (
        <div {...props} className={cn("gf-p-6 gf-rounded-2xl gf-w-fit", className)}>
            {children}
        </div>
    
  )
}

export { Container }