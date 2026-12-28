

const sizeClasses = {
    sm: "px-2.5 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
}

export default function Button({
    children = "login",
    size = "sm",
    className = "",
    type = "button",
    ...props }
) {
    return (
        <button
            type={type}
            className={`font-semibold text-sm text-white rounded-lg bg-crimson/80 transition-all duration-500 ease-out hover:bg-[rgba(140,37,37,0.8)] hover:translate-y-0.5 ${sizeClasses[size] || sizeClasses.sm} ${className}`}
            {...props}>
            {children}
        </button>
    )
}                        