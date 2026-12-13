// `light` turns the red wordmark white for dark backgrounds. The source image has an opaque white
// background, so we invert it to black and use a screen blend to drop that background out.
export default function Logo({ light = false, className = 'h-7' }) {
  return (
    <img
      src="/images/logo.webp"
      alt="Palson household appliances logo"
      width="250"
      height="47"
      className={`w-auto ${light ? 'mix-blend-screen [filter:grayscale(1)_invert(1)_brightness(1.7)]' : 'mix-blend-multiply'} ${className}`}
    />
  )
}
