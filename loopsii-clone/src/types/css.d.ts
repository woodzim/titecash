import "react"

// Izinkan CSS custom properties (mis. { "--x": "1" }) di prop `style`.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
