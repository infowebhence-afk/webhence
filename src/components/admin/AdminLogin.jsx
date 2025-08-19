import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

const provider = new GoogleAuthProvider();

function AdminLogin() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setEmailError("");
    setLoading(true);
    try {
      const { signInWithEmailAndPassword } = await import("firebase/auth");
      const result = await signInWithEmailAndPassword(auth, email, password);
      const user = result.user;
      // Check admin privileges and create user doc if missing
      const userDocRef = doc(db, "users", user.uid);
      let userDoc = await getDoc(userDocRef);
      if (!userDoc.exists()) {
        // Create user doc with default isAdmin: false
        await setDoc(userDocRef, {
          email: user.email,
          displayName: user.displayName || "",
          isAdmin: false,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        });
        // Refetch after creation
        userDoc = await getDoc(userDocRef);
      } else {
        // Update lastLogin for existing user
        await setDoc(userDocRef, {
          lastLogin: new Date().toISOString()
        }, { merge: true });
      }
      const userData = userDoc.data();
      if (!userData.isAdmin) {
        await signOut(auth);
        setEmailError("Insufficient permissions. You are not an admin.");
        setLoading(false);
        return;
      }
      alert(`Welcome, ${user.email}`);
      navigate("/admin/dashboard");
    } catch (error) {
      setEmailError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user exists and has admin privileges
      const userDocRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (!userData.isAdmin) {
          await signOut(auth);
          alert("Insufficient permissions. You are not an admin.");
          return;
        }
        // Update last login for existing admin
        await setDoc(userDocRef, {
          lastLogin: new Date().toISOString()
        }, { merge: true });
      } else {
        // New user - deny access (they need to be pre-approved as admin)
        await signOut(auth);
        alert("Insufficient permissions. Contact administrator for access.");
        return;
      }
      
      alert(`Welcome, ${user.displayName}`);
      navigate("/admin/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md text-center">
          <img 
            src={user.photoURL} 
            alt={user.displayName} 
            className="w-20 h-20 rounded-full mx-auto mb-4"
          />
          <h2 className="text-2xl font-bold mb-2 text-gray-800">Welcome Back!</h2>
          <p className="text-gray-600 mb-4">{user.displayName}</p>
          <p className="text-gray-500 text-sm mb-6">{user.email}</p>
          <div className="space-y-3">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Go to Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Admin Login</h2>
        <button
          onClick={handleGoogleLogin}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Sign in with Google
        </button>
        <div className="my-6 border-t border-gray-200"></div>
        <form onSubmit={handleEmailLogin} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full px-4 py-3 border rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
            autoComplete="username"
          />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 border rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
            autoComplete="current-password"
          />
          {emailError && <div className="text-red-600 text-sm mb-2">{emailError}</div>}
          <button
            type="submit"
            className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in with Email"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
