import Image from "next/image"

export function Gallery({ images }: { images: string[] }) {
  if (!images?.length) return null
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {images.map((src, i) => (
        <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-md">
          <Image
            src={src || `/placeholder.svg?height=600&width=800&query=project gallery image`}
            alt={`Gallery image ${i + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  )
}
