import React from "react"
import "@/styles/pearl-button.css"

type PearlVariant = "primary" | "secondary" | "subtle"
type PearlSize = "sm" | "md" | "lg"

type CommonPearlProps = {
  label?: string
  children?: React.ReactNode
  variant?: PearlVariant
  size?: PearlSize
  className?: string
}

type PearlAsButton = CommonPearlProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined
  }

type PearlAsAnchor = CommonPearlProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string
  }

export type PearlButtonProps = PearlAsButton | PearlAsAnchor

export const PearlButton: React.FC<PearlButtonProps> = ({
  label = "Pearl Button",
  children,
  variant = "primary",
  size = "lg",
  className = "",
  ...rest
}) => {
  const content = (
    <span className="wrap">
      <span className="pearl-content">{children ?? label}</span>
    </span>
  )

  const classes = `pearl-button${className ? ` ${className}` : ""}`

  if ("href" in rest && rest.href !== undefined) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a className={classes} data-variant={variant} data-size={size} {...anchorProps}>
        {content}
      </a>
    )
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      data-variant={variant}
      data-size={size}
      {...buttonProps}
    >
      {content}
    </button>
  )
}
