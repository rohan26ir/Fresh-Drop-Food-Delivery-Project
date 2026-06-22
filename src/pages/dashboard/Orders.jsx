import { useRef } from "react";
import { Card, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { toast } from "react-toastify";
import html2canvas from "html2canvas";
import { FaDownload } from "react-icons/fa";

const orders = [
  { id: 1, items: "Pizza, Burger", total: "$22.98", status: "Delivered", date: "2026-06-20" },
  { id: 2, items: "Sushi, Salad", total: "$18.50", status: "Preparing", date: "2026-06-21" },
  { id: 3, items: "Pasta, Garlic Bread", total: "$15.75", status: "On the way", date: "2026-06-22" },
];

const Orders = () => {
  const receiptRef = useRef(null);

  const downloadReceipt = () => {
    if (receiptRef.current) {
      html2canvas(receiptRef.current).then(canvas => {
        const link = document.createElement("a");
        link.download = "receipt.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
        toast.success("Receipt downloaded!");
      });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Orders</h2>
      <div ref={receiptRef} className="bg-white p-4 rounded-lg shadow mb-6 border">
        <h3 className="font-semibold">Order Summary (mock receipt)</h3>
        <p>Order #123 - Total: $57.23</p>
        <Button onClick={downloadReceipt} variant="outline" className="mt-2">
          <FaDownload className="mr-2" /> Download Receipt
        </Button>
      </div>
      <div className="space-y-4">
        {orders.map(order => (
          <Card key={order.id}>
            <CardContent className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-gray-500">{order.items}</p>
                <p className="text-sm text-gray-400">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">{order.total}</p>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  order.status === "Delivered" ? "bg-green-100 text-green-700" :
                  order.status === "Preparing" ? "bg-yellow-100 text-yellow-700" :
                  "bg-blue-100 text-blue-700"
                }`}>
                  {order.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Orders;