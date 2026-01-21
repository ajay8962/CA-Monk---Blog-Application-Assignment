import { useState } from "react"
import BlogList from "../components/BlogList"
import BlogDetail from "../components/BlogDetail"
import AddBlogForm from "../components/AddBlogForm"


export default function Home() {
  const [activeBlogId, setActiveBlogId] = useState<number | null>(null)

  return (
    <>
      {/* HERO */}
      <section className="bg-gray-50 py-12 text-center">
        <h1 className="text-4xl font-bold">CA Monk Blog</h1>
        <p className="text-gray-500 mt-2">
          Stay updated with the latest trends in finance, accounting, and career growth
        </p>
      </section>
      <AddBlogForm />


      {/* MAIN LAYOUT */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* IMPORTANT GRID */}
        <div className="grid grid-cols-[320px_1fr] gap-8 items-start">

          {/* LEFT PANEL */}
          <aside className="space-y-4 ">
            <h2 className="font-semibold mb-2">Latest Articles</h2>

            <BlogList
              activeId={activeBlogId}
              onSelect={setActiveBlogId}
            />
          </aside>

          {/* RIGHT PANEL */}
          <section className="min-h-[600px]">
            {activeBlogId ? (
              <BlogDetail blogId={activeBlogId} />
            ) : (
              <div className="text-gray-400 text-center mt-40">
                Select an article from the left
              </div>
            )}
          </section>

        </div>
      </main>
    </>
  )
}
