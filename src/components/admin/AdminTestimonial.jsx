import React, { useState, useEffect } from "react";
import Sidebar from "../../utils/Sidebar";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  orderBy,
  query,
  serverTimestamp
} from "firebase/firestore";
import { storage } from "../../firebase";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

const AdminTestimonial = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", designation: "", quote: "", details: "", videoFile: null, imageFile: null, videoUrl: "", imageUrl: "" });
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const q = query(collection(db, "testimonials"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const testimonialList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTestimonials(testimonialList);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      alert("Error fetching testimonials: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const uploadMedia = async (file, folder) => {
    if (!file) return "";
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}-${file.name}`;
    const storageRef = ref(storage, fileName);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.designation.trim() || !form.quote.trim() || !form.details.trim()) {
      alert("Please fill in all required fields");
      return;
    }
    setUploading(true);
    try {
      let videoUrl = form.videoUrl;
      let imageUrl = form.imageUrl;
      if (form.videoFile) {
        videoUrl = await uploadMedia(form.videoFile, "testimonial-videos");
      }
      if (form.imageFile) {
        imageUrl = await uploadMedia(form.imageFile, "testimonial-images");
      }
      const testimonialData = {
        name: form.name.trim(),
        designation: form.designation.trim(),
        quote: form.quote.trim(),
        details: form.details.trim(),
        videoUrl,
        imageUrl,
        updatedAt: serverTimestamp()
      };
      if (editingTestimonial) {
        await updateDoc(doc(db, "testimonials", editingTestimonial.id), testimonialData);
        alert("Testimonial updated successfully!");
      } else {
        testimonialData.createdAt = serverTimestamp();
        await addDoc(collection(db, "testimonials"), testimonialData);
        alert("Testimonial added successfully!");
      }
      setForm({ name: "", designation: "", quote: "", details: "", videoFile: null, imageFile: null, videoUrl: "", imageUrl: "" });
      setEditingTestimonial(null);
      setIsModalOpen(false);
      fetchTestimonials();
    } catch (error) {
      console.error("Error saving testimonial:", error);
      alert("Error saving testimonial: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setForm({
      name: testimonial.name,
      designation: testimonial.designation || "",
      quote: testimonial.quote,
      details: testimonial.details,
      videoFile: null,
      imageFile: null,
      videoUrl: testimonial.videoUrl || "",
      imageUrl: testimonial.imageUrl || ""
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (testimonial) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      await deleteDoc(doc(db, "testimonials", testimonial.id));
      alert("Testimonial deleted successfully!");
      fetchTestimonials();
    } catch (error) {
      console.error("Error deleting testimonial:", error);
      alert("Error deleting testimonial: " + error.message);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Testimonial Management</h1>
            <button
              onClick={() => { setIsModalOpen(true); setForm({ name: "", designation: "", quote: "", details: "", videoFile: null, imageFile: null, videoUrl: "", imageUrl: "" }); setEditingTestimonial(null); }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Testimonial
            </button>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            {loading ? (
              <div className="text-center py-12 text-gray-500">Loading testimonials...</div>
            ) : testimonials.length === 0 ? (
              <div className="text-center py-12 text-gray-500">No testimonials yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quote</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Video</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {testimonials.map((testimonial) => (
                      <tr key={testimonial.id}>
                        <td className="px-6 py-4 font-bold text-gray-800">{testimonial.name}</td>
                        <td className="px-6 py-4 text-gray-700">{testimonial.designation || '-'}</td>
                        <td className="px-6 py-4 text-gray-700">{testimonial.quote}</td>
                        <td className="px-6 py-4 text-gray-700">{testimonial.details}</td>
                        <td className="px-6 py-4 text-blue-600 font-medium break-all">
                          {testimonial.videoUrl ? (
                            <a href={testimonial.videoUrl} target="_blank" rel="noopener noreferrer" className="underline">Video</a>
                          ) : "-"}
                        </td>
                        <td className="px-6 py-4 text-blue-600 font-medium break-all">
                          {testimonial.imageUrl ? (
                            <img src={testimonial.imageUrl} alt="testimonial" className="w-16 h-16 object-cover rounded" />
                          ) : "-"}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleEdit(testimonial)}
                            className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-blue-200 transition mr-2"
                          >Edit</button>
                          <button
                            onClick={() => handleDelete(testimonial)}
                            className="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-red-200 transition"
                          >Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-96">
            <h2 className="text-xl font-bold text-gray-800 mb-6">{editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Designation *</label>
                <input
                  type="text"
                  name="designation"
                  value={form.designation}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quote *</label>
                <input
                  type="text"
                  name="quote"
                  value={form.quote}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Details *</label>
                <textarea
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Video File</label>
                <input
                  type="file"
                  name="videoFile"
                  accept="video/*"
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {form.videoUrl && (
                  <div className="mt-2 text-xs text-blue-600 break-all">Current: <a href={form.videoUrl} target="_blank" rel="noopener noreferrer" className="underline">Video</a></div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image File</label>
                <input
                  type="file"
                  name="imageFile"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {form.imageUrl && (
                  <div className="mt-2">
                    <img src={form.imageUrl} alt="testimonial" className="w-16 h-16 object-cover rounded" />
                  </div>
                )}
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >Cancel</button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >{uploading ? 'Saving...' : (editingTestimonial ? 'Update' : 'Add')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTestimonial;
