"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import animationData from "../assets/Character.json"; // your Lottie JSON file

interface AnimatedLottiePopupProps {
  /** Controls visibility of the popup */
  isVisible: boolean;
  /** Optional width and height */
}

const AnimatedLottiePopup: React.FC<AnimatedLottiePopupProps> = ({
  isVisible,
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 150, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 150, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="fixed bottom-4 left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center space-x-4"
        >
          {/* Lottie Animation */}
          <div style={{ width: 'max-xontent', height:'max-content' }}>
            <Lottie animationData={animationData} loop={true} autoplay={true} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnimatedLottiePopup;
