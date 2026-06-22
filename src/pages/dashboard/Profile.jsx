import { useAuth } from "../../hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { toast } from "react-toastify";

const Profile = () => {
  const { user } = useAuth();

  const handleSave = (e) => {
    e.preventDefault();
    toast.success("Profile updated (mock)");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
      <Card>
        <CardHeader>
          <CardTitle>Edit Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <Input defaultValue={user?.name || "John Doe"} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <Input defaultValue={user?.email || "john@example.com"} type="email" />
            </div>
            <Button type="submit" variant="primary">
              Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile; 