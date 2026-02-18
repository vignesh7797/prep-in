import { Metadata } from "next";
import ProfileClient from "@/components/ProfileClient";

export const metadata: Metadata = {
    title: "Your Profile | Prep-In",
    description: "View your interview preparation progress, stats, and achievements on Prep-In.",
};

export default function ProfilePage() {
    return <ProfileClient />;
}
