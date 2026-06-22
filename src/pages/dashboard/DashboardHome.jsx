import { useAuth } from "../../hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";

const DashboardHome = () => {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Welcome back, {user?.name || "User"}!</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Total Orders</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">12</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Pending</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">3</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Favorites</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">5</p></CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardHome;