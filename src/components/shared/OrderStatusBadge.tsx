type OrderStatus = "placed" | "processing" | "shipped" | "delivered" | "cancelled";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const statusConfig: Record<OrderStatus, { label: string; className: string }> = {
  placed: { label: "Placed", className: "badge-placed" },
  processing: { label: "Processing", className: "badge-processing" },
  shipped: { label: "Shipped", className: "badge-shipped" },
  delivered: { label: "Delivered", className: "badge-delivered" },
  cancelled: { label: "Cancelled", className: "badge-cancelled" },
};

const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => {
  const config = statusConfig[status];

  return (
    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${config.className}`}>
      {config.label}
    </span>
  );
};

export default OrderStatusBadge;
