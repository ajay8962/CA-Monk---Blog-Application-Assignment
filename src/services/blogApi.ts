import axios from "axios"

const API_URL = "http://localhost:3001/blogs"

export const getBlogs = async () => {
  const res = await axios.get(API_URL)
  return res.data
}

export const getBlogById = async (id: number) => {
  const res = await axios.get(`${API_URL}/${id}`)
  return res.data
}

export const addBlog = async (blog: any) => {
  const res = await axios.post(API_URL, blog)
  return res.data
}

export const deleteBlog = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`)
}

export const updateBlog = async (id: number, blog: any) => {
  const res = await axios.put(`${API_URL}/${id}`, blog)
  return res.data
}
