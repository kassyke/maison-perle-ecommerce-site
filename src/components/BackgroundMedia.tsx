interface Props { videoSrc?: string; imageSrc?: string; poster?: string; children?: React.ReactNode }
export default function BackgroundMedia({ videoSrc, imageSrc, poster }: Props) {
  return <>
    {videoSrc ? (
      <video src={videoSrc} poster={poster || imageSrc} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0" />
    ) : imageSrc ? (
      <img src={imageSrc} alt="" className="absolute inset-0 w-full h-full object-cover z-0" />
    ) : (
      <div className="absolute inset-0 z-0" style={{ background: 'hsl(220,34%,6%)' }} />
    )}
    <div className="absolute inset-0 z-0" style={{ background: 'rgba(10,12,18,0.45)' }} />
    <div className="absolute top-0 left-0 right-0 z-[1]" style={{ height: 200, background: 'linear-gradient(to bottom, hsl(220,34%,6%), transparent)' }} />
    <div className="absolute bottom-0 left-0 right-0 z-[1]" style={{ height: 200, background: 'linear-gradient(to top, hsl(220,34%,6%), transparent)' }} />
  </>
}
