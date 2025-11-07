import React, { useState, useEffect, useRef } from "react";
import { message } from "antd";
import ProfileModal from "../modals/ProfileModal";
import { updateCurrentUserProfile, getCurrentUser } from "../../api/auth";

const UserHeader = ({
  userName,
  userRole,
  currentUser,
  onLogout,
  onProfileUpdated,
}) => {
  const [userData, setUserData] = useState(currentUser);
  const [avatarError, setAvatarError] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (currentUser) {
      setUserData(currentUser);
      setAvatarError(false);
    } else {
      // Đọc từ localStorage nếu currentUser không có từ prop
      try {
        const raw = window.localStorage.getItem("currentUser");
        if (raw) {
          const parsed = JSON.parse(raw);
          setUserData(parsed);
          setAvatarError(false);
        }
      } catch {
        setUserData(null);
        setAvatarError(false);
      }
    }
  }, [currentUser]);

  // Đóng dropdown khi click bên ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  useEffect(() => {
    setAvatarError(false);
  }, [userData?.avtUrl, userData?.avatarUrl]);

  const displayName =
    userName || userData?.fullName || userData?.username || "Người dùng";
  const displayRole =
    userRole || userData?.roleName || userData?.roleCode || "Người dùng";
  const avatarUrl = userData?.avtUrl || userData?.avatarUrl || "";
  const initials = (userName || userData?.fullName || userData?.username || "U")
    .trim()
    .charAt(0)
    .toUpperCase();

  const handleLogout = () => {
    setShowDropdown(false);
    if (onLogout) {
      onLogout();
    }
  };

  const handleProfileSubmit = async (payload) => {
    if (!userData?.id) {
      message.error("Không tìm thấy thông tin người dùng");
      return;
    }

    setProfileLoading(true);
    try {
      const res = await updateCurrentUserProfile({
        id: userData.id,
        firstName: payload.firstName,
        lastName: payload.lastName,
        phoneNumber: payload.phoneNumber,
        email: payload.email,
        roleCode: userData.roleCode,
        password: "",
        file: payload.file,
      });

      if (res?.statusCode === 1) {
        message.success(res?.message || "Cập nhật thông tin thành công");
        const refreshed = await getCurrentUser();
        if (refreshed?.statusCode === 1) {
          setUserData(refreshed.data);
          setAvatarError(false);
        }
        onProfileUpdated?.();
        setShowProfileModal(false);
      } else {
        message.error(res?.message || "Cập nhật thông tin thất bại");
      }
    } catch (e) {
      if (!e?.handled401) {
        message.error(e?.message || "Cập nhật thông tin thất bại");
      }
    } finally {
      setProfileLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 border-b border-gray-200">
      {/* Top bar - Brown accent */}
      <div className="h-1 bg-amber-900"></div>

      {/* Main header */}
      <div className="px-6 py-4">
        <div className="flex justify-end items-center">
          {/* Right side - User name and Settings */}
          <div className="flex items-center space-x-4">
            {/* User name */}
            <span className="text-base font-semibold text-gray-900 leading-none">
              {displayName}
            </span>

            {/* Settings */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className={`p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 ${
                  showDropdown ? "bg-gray-100 text-gray-900 shadow-sm" : ""
                }`}
                title="Cài đặt"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden">
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      setShowProfileModal(true);
                    }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <span>Thông tin cá nhân</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => {
          if (!profileLoading) {
            setShowProfileModal(false);
          }
        }}
        user={userData}
        loading={profileLoading}
        onSubmit={handleProfileSubmit}
      />
    </div>
  );
};

export default UserHeader;
