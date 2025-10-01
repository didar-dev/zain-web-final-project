"use client";
import React, { useState } from "react";
import Cookies from "js-cookie";
import RevalidatePath from "@/actions";
import { usePathname } from "next/navigation";

export default function Enroll_Button({
  course_id,
  isEnrolled,
}: {
  course_id: string;
  isEnrolled: boolean;
}) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<any>("");

  if (isEnrolled) {
    return <div>You are already enrolled in this course.</div>;
  }

  const HandleEnrollment = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/courses/enroll/${course_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get("accessToken")}`,
          },
        }
      );
      const data = await res.json();
      if (data?.success) {
        setState("Enrolled Successfully");
        setLoading(false);
        RevalidatePath(pathname);
        setTimeout(() => {
          setState("");
        }, 5000);
      } else {
        alert(data?.message || "Enrollment failed.");
        setLoading(false);
      }
    } catch (error) {
      console.error("Error during enrollment:", error);
      alert("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col">
      <button
        className="w-full bg-blue-600 w-full text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        onClick={HandleEnrollment}
        disabled={loading || state === "Enrolled Successfully"}
      >
        {loading
          ? "Enrolling..."
          : state === "Enrolled Successfully"
          ? "Enrolled"
          : "Enroll"}
      </button>
      {state === "Enrolled Successfully" && (
        <p className="text-green-600 mt-2 text-center">{state}</p>
      )}
    </div>
  );
}
