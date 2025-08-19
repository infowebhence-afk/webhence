import React, { useState, useEffect } from 'react';
import { db, storage } from '../../firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import Sidebar from '../../utils/Sidebar';

function AdminBrandImages() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    imageFile: null,
    imageUrl: '',
    published: false
  });
  const [uploading, setUploading] = useState(false);


  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'brandImages'));
      const imgs = [];
      querySnapshot.forEach((doc) => {
        imgs.push({ id: doc.id, ...doc.data() });
      });
      setImages(imgs);
    } catch (err) {
      console.error('Error fetching images:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, imageFile: e.target.files[0] }));
  };

  const uploadImage = async (file) => {
    if (!file) return '';
    const storageRef = ref(storage, `brandImages/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    try {
      let imageUrl = formData.imageUrl;
      if (formData.imageFile) {
        imageUrl = await uploadImage(formData.imageFile);
      }
      if (editingImage) {
        await updateDoc(doc(db, 'brandImages', editingImage.id), {
          title: formData.title,
          imageUrl,
          published: formData.published
        });
      } else {
        await addDoc(collection(db, 'brandImages'), {
          title: formData.title,
          imageUrl,
          published: formData.published
        });
      }
      setShowModal(false);
      setEditingImage(null);
      setFormData({ title: '', imageFile: null, imageUrl: '', published: false });
      fetchImages();
    } catch (err) {
      console.error('Error saving image:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (img) => {
    setEditingImage(img);
    setFormData({
      title: img.title || '',
      imageFile: null,
      imageUrl: img.imageUrl || '',
      published: img.published || false
    });
    setShowModal(true);
  };

  const handleDelete = async (img) => {
    if (window.confirm('Delete this image?')) {
      try {
        await deleteDoc(doc(db, 'brandImages', img.id));
        if (img.imageUrl) {
          const imageRef = ref(storage, img.imageUrl);
          await deleteObject(imageRef);
        }
        fetchImages();
      } catch (err) {
        console.error('Error deleting image:', err);
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl mb-8 border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-100 flex items-center gap-3">
              <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="8" cy="13" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 13l3 3 3-6" />
              </svg>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Manage Brand Images</h2>
            </div>
            <div className="p-8">
              <button
                className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-full font-semibold shadow hover:bg-blue-700 transition-all"
                onClick={() => { setShowModal(true); setEditingImage(null); setFormData({ title: '', imageFile: null, imageUrl: '', published: false }); }}
              >
                Add Brand Image
              </button>
              {loading ? (
                <div className="text-blue-500">Loading...</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {images.map(img => (
                    <div key={img.id} className="bg-gray-50 rounded-xl shadow p-4 flex flex-col gap-2 border border-gray-200">
                      <img src={img.imageUrl} alt={img.title} className="w-full h-48 object-contain rounded-lg bg-white border" />
                      <div className="font-bold text-lg text-gray-800">{img.title}</div>
                      <div className="flex gap-2 mt-2">
                        <button className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded font-semibold text-xs" onClick={() => handleEdit(img)}>Edit</button>
                        <button className="px-3 py-1 bg-red-100 text-red-800 rounded font-semibold text-xs" onClick={() => handleDelete(img)}>Delete</button>
                      </div>
                      <div className="text-xs text-gray-500">{img.published ? 'Published' : 'Draft'}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal for Add/Edit */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
              <h3 className="text-xl font-bold mb-4">{editingImage ? 'Edit Brand Image' : 'Add Brand Image'}</h3>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Image Title"
                  className="border rounded px-3 py-2"
                  required
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border rounded px-3 py-2"
                  required={!editingImage}
                />
                {formData.imageUrl && (
                  <img src={formData.imageUrl} alt="Preview" className="w-full h-32 object-contain rounded bg-gray-100" />
                )}
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="published"
                    checked={formData.published}
                    onChange={handleInputChange}
                  />
                  Published
                </label>
                <div className="flex gap-2 mt-2">
                  <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded font-semibold" disabled={uploading}>{uploading ? 'Saving...' : 'Save'}</button>
                  <button type="button" className="px-4 py-2 bg-gray-200 text-gray-800 rounded font-semibold" onClick={() => { setShowModal(false); setEditingImage(null); }}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminBrandImages;
