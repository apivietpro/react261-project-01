import toast from "react-hot-toast";

export const showAddToCartToast = () => {
  toast.custom((t) => (
    <div className={`cart-toast ${t.visible ? "show" : ""}`}>
      <div className="cart-toast-title">Đã thêm vào giỏ</div>
      <div className="cart-toast-bar">
        <div className="cart-toast-bar-fill" />
      </div>
    </div>
  ));
};
