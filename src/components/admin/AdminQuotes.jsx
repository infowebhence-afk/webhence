import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../../utils/Sidebar";
import { db } from "../../firebase";
import { 
  collection, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  onSnapshot,
  where,
  serverTimestamp
} from "firebase/firestore";

function AdminQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [filter, setFilter] = useState("all"); // all, pending, in-progress, completed, cancelled
  const [typeFilter, setTypeFilter] = useState("all"); // all, get_quote, start_business
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({ 
    total: 0, 
    pending: 0, 
    inProgress: 0, 
    completed: 0,
    getQuote: 0,
    startBusiness: 0
  });

  useEffect(() => {
    fetchQuotes();
    const unsubscribe = setupRealtimeListener();
    return () => unsubscribe && unsubscribe();
  }, []);

  const setupRealtimeListener = () => {
    const q = query(collection(db, "quotes"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const quotesList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setQuotes(quotesList);
      calculateStats(quotesList);
      setLoading(false);
    });
  };

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, "quotes"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const quotesList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setQuotes(quotesList);
      calculateStats(quotesList);
    } catch (error) {
      console.error("Error fetching quotes:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (quotesList) => {
    const stats = {
      total: quotesList.length,
      pending: quotesList.filter(q => q.status === "pending").length,
      inProgress: quotesList.filter(q => q.status === "in-progress").length,
      completed: quotesList.filter(q => q.status === "completed").length,
      getQuote: quotesList.filter(q => q.type === "get_quote").length,
      startBusiness: quotesList.filter(q => q.type === "start_business").length
    };
    setStats(stats);
  };

  const updateQuoteStatus = async (quoteId, newStatus) => {
    try {
      await updateDoc(doc(db, "quotes", quoteId), {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error updating quote status:", error);
    }
  };

  const deleteQuote = async (quoteId) => {
    if (window.confirm("Are you sure you want to delete this quote request?")) {
      try {
        await deleteDoc(doc(db, "quotes", quoteId));
      } catch (error) {
        console.error("Error deleting quote:", error);
      }
    }
  };

  const getFilteredQuotes = () => {
    let filtered = quotes;

    // Apply status filter
    if (filter !== "all") {
      filtered = filtered.filter(quote => quote.status === filter);
    }

    // Apply type filter
    if (typeFilter !== "all") {
      filtered = filtered.filter(quote => quote.type === typeFilter);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(quote =>
        quote.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.projectType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.company?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Pending", icon: "⏳" },
      "in-progress": { bg: "bg-blue-100", text: "text-blue-800", label: "In Progress", icon: "🔄" },
      completed: { bg: "bg-green-100", text: "text-green-800", label: "Completed", icon: "✅" },
      cancelled: { bg: "bg-red-100", text: "text-red-800", label: "Cancelled", icon: "❌" }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.icon} {config.label}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const typeConfig = {
      get_quote: { bg: "bg-blue-50", text: "text-blue-700", label: "Get Quote", icon: "💰" },
      start_business: { bg: "bg-purple-50", text: "text-purple-700", label: "Start Business", icon: "🚀" }
    };
    
    const config = typeConfig[type] || typeConfig.get_quote;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text} border`}>
        {config.icon} {config.label}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    if (priority === "high") {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
          🔥 High Priority
        </span>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-black mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading quotes...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Quote Management</h1>
            <p className="mt-2 text-gray-600">Manage quote requests from Get Quote and Start Business forms</p>
          </div>

          {/* Stats Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-600">Total Quotes</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-blue-500">{stats.getQuote}</div>
              <div className="text-sm text-gray-600">Get Quote</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="text-2xl font-bold text-purple-600">{stats.startBusiness}</div>
              <div className="text-sm text-gray-600">Start Business</div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search by name, email, company, or project type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
              
              {/* Status Filter */}
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {/* Type Filter */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="get_quote">Get Quote</option>
                <option value="start_business">Start Business</option>
              </select>
            </div>
          </div>

          {/* Quotes List */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            {getFilteredQuotes().length === 0 ? (
              <div className="text-center py-16">
                <div className="text-gray-400 text-6xl mb-4">📭</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No quotes found</h3>
                <p className="text-gray-600">
                  {searchTerm || filter !== "all" || typeFilter !== "all"
                    ? "Try adjusting your filters or search terms"
                    : "No quote requests have been submitted yet"}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contact Info
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type & Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Project Details
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <AnimatePresence>
                      {getFilteredQuotes().map((quote, index) => (
                        <motion.tr
                          key={quote.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ delay: index * 0.05 }}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {quote.name}
                              </div>
                              <div className="text-sm text-gray-500">{quote.email}</div>
                              {quote.phone && (
                                <div className="text-sm text-gray-500">{quote.phone}</div>
                              )}
                              {(quote.company || quote.businessName) && (
                                <div className="text-sm text-blue-600">
                                  {quote.company || quote.businessName}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="space-y-2">
                              {getTypeBadge(quote.type)}
                              {getStatusBadge(quote.status || "pending")}
                              {quote.budget && quote.budget !== "Not specified" && (
                                <div className="text-xs text-green-600 font-medium">
                                  💰 {quote.budget}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="max-w-xs">
                              {quote.projectType && (
                                <div className="text-sm font-medium text-gray-900 mb-1">
                                  {quote.projectType}
                                </div>
                              )}
                              {quote.timeline && (
                                <div className="text-xs text-gray-500 mb-1">
                                  ⏱️ {quote.timeline}
                                </div>
                              )}
                              {quote.projectDescription && (
                                <div className="text-sm text-gray-600 truncate">
                                  {quote.projectDescription.substring(0, 100)}...
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-500">
                              {formatDate(quote.createdAt)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedQuote(quote);
                                  setShowDetailModal(true);
                                }}
                                className="text-black hover:text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded transition-colors"
                              >
                                View
                              </button>
                              <select
                                value={quote.status || "pending"}
                                onChange={(e) => updateQuoteStatus(quote.id, e.target.value)}
                                className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-black focus:border-transparent"
                              >
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                              <button
                                onClick={() => deleteQuote(quote.id)}
                                className="text-red-600 hover:text-red-800 transition-colors"
                                title="Delete quote"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {showDetailModal && selectedQuote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowDetailModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Quote Details</h2>
                    <div className="flex items-center space-x-2 mt-2">
                      {getTypeBadge(selectedQuote.type)}
                      {getStatusBadge(selectedQuote.status || "pending")}
                    </div>
                  </div>
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Contact Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div><span className="font-medium">Name:</span> {selectedQuote.name}</div>
                    <div><span className="font-medium">Email:</span> {selectedQuote.email}</div>
                    {selectedQuote.phone && (
                      <div><span className="font-medium">Phone:</span> {selectedQuote.phone}</div>
                    )}
                    {(selectedQuote.company || selectedQuote.businessName) && (
                      <div>
                        <span className="font-medium">Company:</span> {selectedQuote.company || selectedQuote.businessName}
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    {selectedQuote.projectType && (
                      <div><span className="font-medium">Project Type:</span> {selectedQuote.projectType}</div>
                    )}
                    {selectedQuote.budget && (
                      <div><span className="font-medium">Budget:</span> {selectedQuote.budget}</div>
                    )}
                    {selectedQuote.timeline && (
                      <div><span className="font-medium">Timeline:</span> {selectedQuote.timeline}</div>
                    )}
                    {selectedQuote.projectDescription && (
                      <div>
                        <span className="font-medium">Description:</span>
                        <p className="mt-1 text-gray-700 whitespace-pre-wrap">{selectedQuote.projectDescription}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Information for Start Business */}
                {selectedQuote.type === "start_business" && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Business Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      {selectedQuote.businessType && (
                        <div><span className="font-medium">Business Type:</span> {selectedQuote.businessType}</div>
                      )}
                      {selectedQuote.targetAudience && (
                        <div><span className="font-medium">Target Audience:</span> {selectedQuote.targetAudience}</div>
                      )}
                      {selectedQuote.currentChallenges && (
                        <div>
                          <span className="font-medium">Current Challenges:</span>
                          <p className="mt-1 text-gray-700 whitespace-pre-wrap">{selectedQuote.currentChallenges}</p>
                        </div>
                      )}
                      {selectedQuote.businessGoals && (
                        <div>
                          <span className="font-medium">Business Goals:</span>
                          <p className="mt-1 text-gray-700 whitespace-pre-wrap">{selectedQuote.businessGoals}</p>
                        </div>
                      )}
                      {selectedQuote.additionalInfo && (
                        <div>
                          <span className="font-medium">Additional Information:</span>
                          <p className="mt-1 text-gray-700 whitespace-pre-wrap">{selectedQuote.additionalInfo}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Timestamp Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Timeline</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div><span className="font-medium">Submitted:</span> {formatDate(selectedQuote.createdAt)}</div>
                    {selectedQuote.updatedAt && (
                      <div><span className="font-medium">Last Updated:</span> {formatDate(selectedQuote.updatedAt)}</div>
                    )}
                  </div>
                </div>

                {/* Status Management */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Status Management</h3>
                  <div className="flex items-center space-x-4">
                    <select
                      value={selectedQuote.status || "pending"}
                      onChange={(e) => {
                        updateQuoteStatus(selectedQuote.id, e.target.value);
                        setSelectedQuote({ ...selectedQuote, status: e.target.value });
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this quote request?")) {
                          deleteQuote(selectedQuote.id);
                          setShowDetailModal(false);
                        }
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Delete Quote
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-4">
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                  <a
                    href={`mailto:${selectedQuote.email}?subject=Re: Your ${selectedQuote.type === 'get_quote' ? 'Quote Request' : 'Business Consultation Request'}`}
                    className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    Reply via Email
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminQuotes;
