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

const AdminFAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({ question: "", answer: "", category: "General", limit: "" });
  const [editingFaq, setEditingFaq] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [customCategory, setCustomCategory] = useState("");

  const categoryOptions = ["General", "Technical", "Billing", "Account", "Other"];

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    try {
      const q = query(collection(db, "faqs"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const faqList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        limit: doc.data().limit || ""
      }));
      setFaqs(faqList);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
      alert("Error fetching FAQs: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category" && value !== "Other") {
      setCustomCategory("");
    }
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalCategory = form.category === "Other" && customCategory.trim() ? customCategory.trim() : form.category;
    if (!form.question.trim() || !form.answer.trim() || !finalCategory || (form.limit !== "" && isNaN(Number(form.limit)))) {
      alert("Please fill in all fields and enter a valid limit");
      return;
    }
    setUploading(true);
    try {
      const faqData = {
        question: form.question.trim(),
        answer: form.answer.trim(),
        category: finalCategory,
        limit: form.limit !== "" ? Number(form.limit) : "",
      };
      if (editingFaq) {
        await updateDoc(doc(db, "faqs", editingFaq.id), {
          ...faqData,
          updatedAt: serverTimestamp()
        });
        alert("FAQ updated successfully!");
      } else {
        await addDoc(collection(db, "faqs"), {
          ...faqData,
          createdAt: serverTimestamp()
        });
        alert("FAQ added successfully!");
      }
      setForm({ question: "", answer: "", category: "General", limit: "" });
      setCustomCategory("");
      setEditingFaq(null);
      setIsModalOpen(false);
      fetchFaqs();
    } catch (error) {
      console.error("Error saving FAQ:", error);
      alert("Error saving FAQ: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (faq) => {
    setEditingFaq(faq);
    setForm({
      question: faq.question,
      answer: faq.answer,
      category: faq.category || "General",
      limit: faq.limit !== undefined ? String(faq.limit) : ""
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (faq) => {
    if (!window.confirm('Are you sure you want to delete this FAQ?')) return;
    try {
      await deleteDoc(doc(db, "faqs", faq.id));
      alert("FAQ deleted successfully!");
      fetchFaqs();
    } catch (error) {
      console.error("Error deleting FAQ:", error);
      alert("Error deleting FAQ: " + error.message);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">FAQ Management</h1>
            <button
              onClick={() => { setIsModalOpen(true); setForm({ question: "", answer: "", category: "General" }); setEditingFaq(null); }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add FAQ
            </button>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            {loading ? (
              <div className="text-center py-12 text-gray-500">Loading FAQs...</div>
            ) : faqs.length === 0 ? (
              <div className="text-center py-12 text-gray-500">No FAQs yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Question</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Answer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Limit</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {faqs.map((faq) => (
                      <tr key={faq.id}>
                        <td className="px-6 py-4 whitespace-pre-line font-bold text-gray-800">{faq.question}</td>
                        <td className="px-6 py-4 whitespace-pre-line text-gray-700">{faq.answer}</td>
                        <td className="px-6 py-4 text-blue-600 font-medium">{faq.category || "General"}</td>
                        <td className="px-6 py-4 text-gray-700">{faq.limit !== undefined && faq.limit !== "" ? faq.limit : "-"}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleEdit(faq)}
                            className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-blue-200 transition mr-2"
                          >Edit</button>
                          <button
                            onClick={() => handleDelete(faq)}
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
            <h2 className="text-xl font-bold text-gray-800 mb-6">{editingFaq ? 'Edit FAQ' : 'Add FAQ'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Question *</label>
                <input
                  type="text"
                  name="question"
                  value={form.question}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Answer *</label>
                <textarea
                  name="answer"
                  value={form.answer}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {form.category === "Other" && (
                  <input
                    type="text"
                    name="customCategory"
                    value={customCategory}
                    onChange={e => setCustomCategory(e.target.value)}
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter custom category"
                    required
                  />
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Limit</label>
                <input
                  type="number"
                  name="limit"
                  value={form.limit}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter limit (optional)"
                />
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
                >{uploading ? 'Saving...' : (editingFaq ? 'Update' : 'Add')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFAQ;
