import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addBlog } from "../services/blogApi"
import { useState } from "react"

export default function AddBlogForm() {
  const queryClient = useQueryClient()
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: addBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] })
      alert("Blog Added Successfully ✅")
      setImagePreview(null)
    },
  })

  // convert image to base64
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget

    if (!imagePreview) {
      alert("Please upload a cover image")
      return
    }

    mutation.mutate({
      title: (form.elements.namedItem("title") as HTMLInputElement).value,
      description: (form.elements.namedItem("description") as HTMLInputElement).value,
      content: (form.elements.namedItem("content") as HTMLTextAreaElement).value,
      coverImage: imagePreview, // base64 image
      category: ["FINANCE"],
      date: new Date().toISOString(),
    })

    form.reset()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-lg p-4 mb-6"
    >
      <h3 className="font-semibold mb-4">Add New Blog</h3>

      {/* Title */}
      <input
        name="title"
        placeholder="Blog Title"
        required
        className="w-full border rounded p-2 mb-3"
      />

      {/* Description */}
      <input
        name="description"
        placeholder="Short Description"
        required
        className="w-full border rounded p-2 mb-3"
      />

      {/* Image Upload */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="w-full mb-3"
      />

      {/* Image Preview */}
      {imagePreview && (
        <img
          src={imagePreview}
          alt="Preview"
          className="h-40 w-full object-cover rounded mb-3"
        />
      )}

      {/* Content */}
      <textarea
        name="content"
        placeholder="Full Blog Content"
        required
        rows={4}
        className="w-full border rounded p-2 mb-3"
      />

      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 rounded text-sm"
      >
        Add Blog
      </button>
    </form>
  )
}
