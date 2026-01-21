import { useQuery } from "@tanstack/react-query"
import { getBlogs } from "../services/blogApi"
import BlogCard from "./BlogCard"

export default function BlogList({ onSelect, activeId }: any) {
  const { data } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  })

  return (
    <div className="space-y-4">
      {data?.map((blog: any) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          active={activeId === blog.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
