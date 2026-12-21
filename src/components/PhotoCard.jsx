import { resolveImageUrl } from '../api/client'

const PhotoCard = ({ photo, onToggle }) => {
  const imageSrc = resolveImageUrl(photo.imageUrl || photo.image)

  return (
    <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-4 hover:border-neutral-600 transition">

      <div className="overflow-hidden rounded-lg">
        <img
          src={imageSrc}
          alt={photo.title}
          className="w-full h-72 object-cover hover:scale-105 transition duration-500"
        />
      </div>

      <div className="flex items-center justify-between gap-2 mt-4 mb-2">
        <h3 className="text-lg font-semibold text-white">{photo.title}</h3>
        <span className="border border-neutral-700 text-neutral-300 text-xs px-3 py-1 rounded-full shrink-0">
          {photo.category}
        </span>
      </div>

      {photo.photographerName && (
        <p className="text-neutral-500 text-xs mb-3">
          By {photo.photographerName}
        </p>
      )}

      <div className="flex items-center gap-5 text-sm text-neutral-300 mb-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(photo.selected)}
            onChange={() => onToggle(photo._id, { selected: !photo.selected })}
          />
          Select
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(photo.favourite)}
            onChange={() => onToggle(photo._id, { favourite: !photo.favourite })}
          />
          Favourite
        </label>
      </div>

      <a href={imageSrc} download={photo.title} target="_blank" rel="noreferrer" className="btn w-full text-center text-sm py-2.5">
        Download Photo
      </a>

    </div>
  )
}

export default PhotoCard
