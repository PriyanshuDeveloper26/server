import React from "react";
import Sidebar from "../components/sidebar/sidebar";
import Footer from "../components/footer/Footer";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import WelcomeBanner from "../../assets/images/welcome gif.gif";
const AdminDashboard = () => {
  const navigate = useNavigate();
  const currentTime = new Date();
  const currentHour = currentTime.getHours();
  let greeting;
  if (currentHour < 12) {
    greeting = "Good Morning 🌻";
  } else if (currentHour < 18) {
    greeting = "Good Afternoon 🌞";
  } else {
    greeting = "Good Evening 🌃";
  }
  return (
    <>
      <Sidebar />
      <div className="min-h-screen text-gray-100">
        <div className="w-fit h-full bg-blue-900/10 backdrop-blur-lg ml-[240px] mr-4 mt-4 mb-4 min-h-screen backdrop-blur-lg border border-gray-700 rounded-lg p-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-between rounded-lg bg-[#1e293b] mb-4"
          >
            <p className="text-lg ml-4 mt-2 mb-2 font-bold text-[#f5deb3]">
              {greeting}
            </p>
            <div className="flex space-x-4 mt-2 mb-2 mr-4">
              <p
                className="text-[#f5deb3] text-lg font-semibold cursor-pointer hover:text-green-400"
                onClick={() => navigate("/user_profile")}
              >
                Welcome 👋, {localStorage.getItem("name")}
              </p>
            </div>
          </motion.div>

          <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={WelcomeBanner}
            alt="Welcome Banner"
            className="w-full mb-10 rounded-lg"
          />
        </motion.div>
        <motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                onClick={() => navigate("/uploads")}
                className="cursor-pointer p-6 bg-gradient-to-r from-green-600 to-green-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h2 className="text-2xl font-bold text-white mb-3">
                  Manage Users
                </h2>
                <p className="text-lg font-semibold text-white/90">
                  Manage users
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                onClick={() => navigate("/uploads")}
                className="cursor-pointer p-6 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h2 className="text-2xl font-bold text-white mb-3">
                  Manage Files
                </h2>
                <p className="text-lg font-semibold text-white/90">
                  Manage files
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                onClick={() => navigate("/uploads")}
                className="cursor-pointer p-6 bg-gradient-to-r from-pink-600 to-pink-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h2 className="text-2xl font-bold text-white mb-3">
                  Manage Charts
                </h2>
                <p className="text-lg font-semibold text-white/90">
                  Manage charts
                </p>
              </motion.div>
            </div>
        </motion.div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
