import { useState, useEffect } from "react";
import { getCategories, createPost } from "../api/api";

export default function PostBlog() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ title:"", content:"", excerpt:"", category:"", image:null, published:false });
  const [message, setMessage] = useState("");

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  const handleChange = e => {
    const {name, value, type, checked, files} = e.target;
    if(type==="file") setFormData({...formData, [name]: files[0]});
    else if(type==="checkbox") setFormData({...formData, [name]: checked});
    else setFormData({...formData, [name]: value});
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const form = new FormData();
      Object.keys(formData).forEach(k => form.append(k, formData[k]));
      await createPost(form);
      setMessage("✅ Post created!");
      setFormData({ title:"", content:"", excerpt:"", category:"", image:null, published:false });
    } catch {
      setMessage("❌ Failed to create post");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-8">
      <h1 className="text-2xl font-bold mb-4">Create New Blog Post</h1>
      {message && <p className="mb-4">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" required className="w-full p-2 border"/>
        <textarea name="excerpt" value={formData.excerpt} onChange={handleChange} placeholder="Excerpt" required className="w-full p-2 border"/>
        <textarea name="content" value={formData.content} onChange={handleChange} placeholder="Content" required className="w-full p-2 border"/>
        <select name="category" value={formData.category} onChange={handleChange} required className="w-full p-2 border">
          <option value="">Select Category</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input type="file" name="image" onChange={handleChange}/>
        <label><input type="checkbox" name="published" checked={formData.published} onChange={handleChange}/> Publish</label>
        <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  );
}
