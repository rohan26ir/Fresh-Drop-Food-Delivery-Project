import { cn } from "../../lib/utils";

export const Card = ({ className, children }) => (
  <div className={cn("bg-white rounded-lg shadow border border-gray-200", className)}>
    {children}
  </div>
);

export const CardHeader = ({ className, children }) => (
  <div className={cn("px-6 py-4 border-b border-gray-200", className)}>{children}</div>
);

export const CardTitle = ({ className, children }) => (
  <h3 className={cn("text-xl font-semibold", className)}>{children}</h3>
);

export const CardContent = ({ className, children }) => (
  <div className={cn("px-6 py-4", className)}>{children}</div>
);