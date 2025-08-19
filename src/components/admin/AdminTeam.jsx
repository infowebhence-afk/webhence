
import React, { useState, useEffect } from "react";
import Sidebar from "../../utils/Sidebar";
import { db, storage } from "../../firebase";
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
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from "firebase/storage";



const AdminTeam = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    imageFile: null,
    imageUrl: ''
  });
  const [uploading, setUploading] = useState(false);

  // Fetch team members from Firestore
  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const q = query(collection(db, "team"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const teamList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTeam(teamList);
    } catch (error) {
      console.error("Error fetching team:", error);
      alert("Error fetching team: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        imageFile: file
      }));
    }
  };

  const uploadImage = async (file) => {
    if (!file) return null;
    
    try {
      const fileName = `team-images/${Date.now()}-${Math.random().toString(36).substring(7)}-${file.name}`;
      const storageRef = ref(storage, fileName);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return downloadURL;
    } catch (error) {
      console.error("Error uploading image:", error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.role.trim()) {
      alert("Please fill in name and role");
      return;
    }

    if (!editingMember && !formData.imageFile) {
      alert("Please select an image");
      return;
    }

    setUploading(true);

    try {
      let imageUrl = formData.imageUrl;
      
      // Upload new image if file is selected
      if (formData.imageFile) {
        imageUrl = await uploadImage(formData.imageFile);
      }

      const teamData = {
        name: formData.name.trim(),
        role: formData.role.trim(),
        imageUrl: imageUrl,
        updatedAt: serverTimestamp()
      };

      if (editingMember) {
        // Update existing team member
        await updateDoc(doc(db, "team", editingMember.id), teamData);
        alert("Team member updated successfully!");
      } else {
        // Create new team member
        teamData.createdAt = serverTimestamp();
        await addDoc(collection(db, "team"), teamData);
        alert("Team member added successfully!");
      }

      // Reset form and close modal
      setFormData({
        name: '',
        role: '',
        imageFile: null,
        imageUrl: ''
      });
      setEditingMember(null);
      setIsModalOpen(false);
      fetchTeam(); // Refresh the list
    } catch (error) {
      console.error("Error saving team member:", error);
      alert("Error saving team member: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData({
      name: member.name || '',
      role: member.role || '',
      imageFile: null,
      imageUrl: member.imageUrl || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (member) => {
    if (!window.confirm('Are you sure you want to delete this team member?')) {
      return;
    }

    try {
      // Delete image from storage if it exists
      if (member.imageUrl) {
        try {
          const imageRef = ref(storage, member.imageUrl);
          await deleteObject(imageRef);
        } catch (error) {
          console.log("Image may not exist in storage:", member.imageUrl);
        }
      }

      // Delete team member document
      await deleteDoc(doc(db, "team", member.id));
      alert("Team member deleted successfully!");
      fetchTeam(); // Refresh the list
    } catch (error) {
      console.error("Error deleting team member:", error);
      alert("Error deleting team member: " + error.message);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-xl text-gray-600">Loading team members...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow p-8 mb-10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Team Management</h2>
              <button
                onClick={() => {
                  setEditingMember(null);
                  setFormData({
                    name: '',
                    role: '',
                    imageFile: null,
                    imageUrl: ''
                  });
                  setIsModalOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Add Team Member
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow p-6">
            {team.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">No team members yet</h3>
                <p className="text-gray-500 mb-6">Get started by adding your first team member</p>
                <button 
                  onClick={() => {
                    setEditingMember(null);
                    setFormData({
                      name: '',
                      role: '',
                      imageFile: null,
                      imageUrl: ''
                    });
                    setIsModalOpen(true);
                  }}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Your First Team Member
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Added</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {team.map((member) => (
                      <tr key={member.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <img 
                            src={member.imageUrl} 
                            alt={member.name} 
                            className="w-14 h-14 rounded-full object-cover border-2 border-blue-100" 
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap font-bold text-gray-800">{member.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-blue-600 font-medium">{member.role}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500">{formatDate(member.createdAt)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button 
                            onClick={() => handleEdit(member)}
                            className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-blue-200 transition mr-2"
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDelete(member)} 
                            className="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-red-200 transition"
                          >
                            Delete
                          </button>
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
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              {editingMember ? 'Edit Team Member' : 'Add Team Member'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role *
                </label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image {editingMember ? '' : '*'}
                </label>
                
                {/* Current Image Preview */}
                {(formData.imageUrl || formData.imageFile) && (
                  <div className="mb-3">
                    <img
                      src={formData.imageFile ? URL.createObjectURL(formData.imageFile) : formData.imageUrl}
                      alt="Preview"
                      className="w-20 h-20 rounded-full object-cover border-2 border-gray-300"
                    />
                  </div>
                )}
                
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {editingMember ? 'Leave empty to keep current image' : 'Required for new members'}
                </p>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
                >
                  {uploading ? 'Saving...' : (editingMember ? 'Update' : 'Add')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTeam;
