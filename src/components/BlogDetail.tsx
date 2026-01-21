import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../services/blogApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBlog } from "../services/blogApi";
import { useState } from "react";
import EditBlogForm from "./EditBlogForm";

export default function BlogDetail({ blogId }: any) {
  const { data } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId),
  });

  const [isEditing, setIsEditing] = useState(false);

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () => deleteBlog(blogId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      alert("Blog Deleted ❌");
    },
  });

  if (!data) return null;

  return (
    <article className="bg-white p-6 rounded-xl border">
      <img
        src={data.coverImage}
        className="w-full h-[320px] object-cover rounded-xl"
      />

      <p className="text-indigo-600 text-sm mt-4">
        {data.category.join(", ")} • 5 min read
      </p>

      <h1 className="text-3xl font-bold mt-2">{data.title}</h1>

      <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded text-sm">
        Share Article
      </button>
      <button
        onClick={() => setIsEditing(true)}
        className="mt-4 bg-gray-200 px-4 py-2 rounded text-sm"
      >
        Edit
      </button>

      <button
        onClick={() => deleteMutation.mutate()}
        className="mt-4 ml-3 bg-red-500 text-white px-4 py-2 rounded text-sm"
      >
        Delete
      </button>
      <div className="grid grid-cols-3 gap-4 mt-6 border rounded-lg p-4 text-center text-sm">
        <div>
          <p className="text-gray-400">CATEGORY</p>
          <p>{data.category[0]}</p>
        </div>
        <div>
          <p className="text-gray-400">READ TIME</p>
          <p>5 mins</p>
        </div>
        <div>
          <p className="text-gray-400">DATE</p>
          <p>{new Date(data.date).toDateString()}</p>
        </div>
      </div>

      <p className="mt-6 text-gray-600 leading-relaxed">{data.content}</p>
      {isEditing && (
        <EditBlogForm blog={data} onClose={() => setIsEditing(false)} />
      )}
    </article>
  );
}
