import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateBlog } from "../services/blogApi"

export default function EditBlogForm({
  blog,
  onClose,
}: {
  blog: any
  onClose: () => void
}) {
  const queryClient = useQueryClient()
  const [image, setImage] = useState<string>(blog.coverImage)

  const mutation = useMutation({
    mutationFn: (updated: any) => updateBlog(blog.id, updated),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] })
      queryClient.invalidateQueries({ queryKey: ["blog", blog.id] })
      alert("Blog Updated ✅")
      onClose()
    },
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setImage(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget

    mutation.mutate({
      ...blog,
      title: (form.elements.namedItem("title") as HTMLInputElement).value,
      description: (form.elements.namedItem("description") as HTMLInputElement).value,
      content: (form.elements.namedItem("content") as HTMLTextAreaElement).value,
      coverImage: image,
      date: new Date().toISOString(),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-lg p-4 mt-6"
    >
      <h3 className="font-semibold mb-4">Edit Blog</h3>

      <input
        name="title"
        defaultValue={blog.title}
        className="w-full border p-2 mb-2"
      />

      <input
        name="description"
        defaultValue={blog.description}
        className="w-full border p-2 mb-2"
      />

      {/* Image replace */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="mb-2"
      />

      <img
        src={image}
        className="w-full h-40 object-cover rounded mb-3"
      />

      <textarea
        name="content"
        defaultValue={blog.content}
        rows={4}
        className="w-full border p-2 mb-3"
      />

      <div className="flex gap-3">
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">
          Update Blog
        </button>
        <button
          type="button"
          onClick={onClose}
          className="border px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
