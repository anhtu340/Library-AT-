import React, { useState, useEffect } from "react";
import BorrowConfirmModal from "../modals/BorrowConfirmModal";
import { preBorrowList, borrowBooks } from "../../api/admin/books";
import { preBorrowDelete } from "../../api/admin/books";
import { message } from "antd";

const BorrowCart = ({
  selectedBooks,
  onRemoveBook,
  onConfirmBorrow,
  registerOpen,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [serverBooks, setServerBooks] = useState([]);

  // Cho phép trang cha đăng ký hàm mở giỏ hàng
  useEffect(() => {
    if (typeof registerOpen === "function") {
      registerOpen(async () => {
        try {
          const res = await preBorrowList();
          if (res?.statusCode === 1) {
            const list = Array.isArray(res?.data) ? res.data : [];
            const mapped = list.map((b) => ({
              id: b.id,
              title: b.name,
              category: b.category || "",
              language: b.language || "",
              quantity: 1,
            }));
            setServerBooks(mapped);
            setShowConfirmModal(true);
          } else {
            message.error(res?.message || "Không tải được giỏ mượn");
          }
        } catch (e) {
          message.error(e?.message || "Không tải được giỏ mượn");
        }
      });
    }
  }, [registerOpen]);

  const handleConfirm = () => {
    const doConfirm = async () => {
      const current = serverBooks.length ? serverBooks : selectedBooks;
      const ids = current.map((b) => b.id);
      try {
        const res = await borrowBooks(ids);
        if (res?.statusCode === 1) {
          const totalQuantity = current.reduce(
            (sum, book) => sum + (book.quantity || 1),
            0
          );
          const ticketData = {
            total: `${String(totalQuantity).padStart(2, "0")} Cuốn`,
          };
          setSuccessData(ticketData);
          setShowConfirmModal(false);
          setShowSuccessModal(true);
          setServerBooks([]);
          if (onConfirmBorrow) onConfirmBorrow(current, ticketData);
          message.success(res?.message || "Xác nhận mượn thành công");
        } else {
          message.error(res?.message || "Xác nhận mượn thất bại");
        }
      } catch (e) {
        message.error(e?.message || "Xác nhận mượn thất bại");
      }
    };

    void doConfirm();
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    setSuccessData(null);
  };

  const displayBooks = serverBooks.length ? serverBooks : selectedBooks;

  const handleRemoveInCart = async (bookId) => {
    // Nếu đang hiển thị dữ liệu từ server thì xoá trên server
    if (serverBooks.length) {
      try {
        const res = await preBorrowDelete(bookId);
        const ok =
          res?.statusCode === 1 ||
          res?.status === 200 ||
          res?.status === 204 ||
          res?.data?.statusCode === 1;
        if (ok) {
          setServerBooks((prev) => prev.filter((b) => b.id !== bookId));
          message.success(res?.message || "Đã xoá khỏi giỏ");
        } else {
          message.error(res?.message || "Xoá khỏi giỏ thất bại");
        }
      } catch (e) {
        message.error(e?.message || "Xoá khỏi giỏ thất bại");
      }
    } else if (onRemoveBook) {
      onRemoveBook(bookId);
    }
  };

  return (
    <>
      {/* Right narrow sidebar: vertical text, no click */}
      <div className="w-16 bg-gray-800 flex flex-col items-center justify-center relative">
        <div className="text-white font-bold text-lg tracking-wider flex flex-col items-center space-y-1">
          <div>M</div>
          <div>Ư</div>
          <div>Ợ</div>
          <div>N</div>
          <div> </div>
          <div>S</div>
          <div>Á</div>
          <div>C</div>
          <div>H</div>
        </div>
      </div>

      {/* Confirm Modal */}
      <BorrowConfirmModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirm}
        onRemove={handleRemoveInCart}
        selectedBooks={displayBooks}
      />
    </>
  );
};

export default BorrowCart;
