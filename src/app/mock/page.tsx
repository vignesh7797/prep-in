import { Metadata } from "next";
import MockInterviewClient from "@/components/MockInterviewClient";

export const metadata: Metadata = {
    title: "Mock Interview | Prep-In Arena",
    description: "Practice your technical interview skills with real-time feedback. Choose your topics and duration to simulate a professional engineering interview.",
};

export default function MockSetupPage() {
    return <MockInterviewClient />;
}
