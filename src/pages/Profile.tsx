import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  User,
  Mail,
  Lock,
  Save,
  ShieldCheck
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const [userData, setUserData] = useState({
    name: "John Doe",
    email: "john@autoextract.ai",
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Success",
        description: "Profile updated successfully.",
      });
    }, 600);
  };

  return (
    <SidebarProvider>
      <div className="h-screen flex w-full overflow-hidden bg-[#f8fafc]">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center gap-4 border-b border-border/40 px-6 bg-white/70 backdrop-blur-md sticky top-0 z-30 shadow-sm">
            <div className="flex flex-col text-left">
              <h1 className="text-sm font-semibold text-foreground">Profile</h1>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Account Settings</p>
            </div>
          </header>


        </div>
      </div>
    </SidebarProvider>
  );
};

export default Profile;
