import { useState } from "react";
import { LoginError } from "../models/User.model";

function EyeIcon({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={-1}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
    >
      {open ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.98 8.223A10.477 10.477 0 002.25 12s3.75 7.5 9.75 7.5c2.042 0 3.86-.492 5.385-1.318M19.07 15.545A10.45 10.45 0 0021.75 12s-3.75-7.5-9.75-7.5a9.956 9.956 0 00-4.197.897"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.53 9.53a3 3 0 014.24 4.24m-4.24-4.24L4.5 4.5m9.24 9.24l6.26 6.26"
          />
        </svg>
      )}
    </button>
  );
}

const LoginModal = ({
  showLoginModal,
  setShowLoginModal,
}: {
  showLoginModal: boolean;
}) => {
  const [errors, setError] = useState<LoginError | undefined>({});
  const [showPassword, setShowPassword] = useState(false);
  return (
    <>
      {showLoginModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-lg p-8 w-screen h-screen relative min-h-[300px] sm:max-w-sm sm:mx-auto sm:rounded-lg sm:p-8 w-screen rounded-none p-4 md:w-auto md:h-auto md:rounded-lg md:p-8">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl font-bold"
              onClick={() => {
                setShowLoginModal(false);
              }}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
            <div className="w-full h-full flex flex-col justify-center">
              <form
                className="flex flex-col gap-4"
                onSubmit={() =>
                  setError({ password: "This is a required field." })
                }
              >
                <div className="w-full">
                  <input
                    type="text"
                    placeholder="Enter your username"
                    className={`border rounded px-4 py-2 w-full focus:outline-none focus:border-blue-500 ${
                      errors?.username ? "border-red-500" : ""
                    }`}
                    name="username"
                    required
                  />
                  {errors?.username && (
                    <div className="block text-red-500 text-sm mt-1">
                      {errors?.username}
                    </div>
                  )}
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      className="text-blue-600 text-sm hover:underline focus:outline-none"
                    >
                      Forget username?
                    </button>
                  </div>
                </div>
                <div className="w-full">
                  <div className="relative w-full">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className={`border rounded px-4 py-2 w-full focus:outline-none focus:border-blue-500 pr-10 ${
                        errors?.password ? "border-red-500" : ""
                      }`}
                      name="password"
                      required
                    />
                    <EyeIcon
                      open={showPassword}
                      onClick={() => setShowPassword((v) => !v)}
                    />
                  </div>
                  {errors?.password && (
                    <div className="block text-red-500 text-sm mt-1">
                      {errors?.password}
                    </div>
                  )}
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      className="text-blue-600 text-sm hover:underline focus:outline-none"
                    >
                      Forget password?
                    </button>
                  </div>
                  <div className="mt-6" />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white rounded px-4 py-2 font-semibold hover:bg-blue-700 w-full"
                  >
                    Login
                  </button>
                </div>{" "}
                {/* Close password input block */}
              </form>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default LoginModal;
