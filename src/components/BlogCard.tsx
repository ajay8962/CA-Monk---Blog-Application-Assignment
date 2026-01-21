export default function BlogCard({
  blog,
  active,
  onSelect,
}: {
  blog: any
  active: boolean
  onSelect: (id: number) => void
}) {
  return (
    <div
      onClick={() => onSelect(blog.id)}
      className={`relative bg-white rounded-xl border cursor-pointer
        px-4 py-3 transition
        ${active ? "border-indigo-500 shadow-md" : "border-gray-200 hover:shadow-sm"}`}
    >
      {/* Active left blue line */}
      {active && (
        <div className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-600 rounded-full" />
      )}

      {/* Category + Time */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1 text-xs font-semibold text-indigo-600 uppercase">
          <span className="inline-block w-3 h-3 rounded-full border-2 border-indigo-600"></span>
          {blog.category?.[0]}
        </div>

        <span className="text-[11px] text-gray-400">
          {blog.time || "2 days ago"}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-gray-900 leading-snug mt-1">
        {blog.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
        {blog.description}
      </p>

      {/* Tag / Badge */}
      {blog.tag && (
        <div className="mt-3">
          <span
            className="inline-block px-2 py-0.5 text-[10px] font-medium
            rounded-full bg-gray-100 text-gray-600"
          >
            {blog.tag}
          </span>
        </div>
      )}
    </div>
  )
}
