"use client";

import { useState } from "react";
import LoginModal from "../lib/login-modal";

const Login = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  return (
    <>
      <div
        className="text-white"
        onClick={() => {
          setShowLoginModal(true);
        }}
      >
        Login
      </div>
      <LoginModal
        showLoginModal={showLoginModal}
        setShowLoginModal={setShowLoginModal}
      />
    </>
  );
};

export default Login;
