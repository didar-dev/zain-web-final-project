import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import Enroll_Button from "@/components/Course/Enroll_Button";
import LessonList, { Lesson } from "@/components/LessonList";
import { cookies } from "next/headers";

const GetCourseDetails = async (course_id: string) => {
  const accessToken = (await cookies()).get("accessToken")?.value;

  try {
    const res = await fetch(
      `${process.env?.NEXT_PUBLIC_API_URL}/courses/${course_id}`,
      {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          Authorization: accessToken ? `Bearer ${accessToken}` : "",
        },
      }
    );
    const data = await res.json();
    if (data?.success) {
      return data.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching course details:", error);
    return null;
  }
};

export default async function page({
  params,
}: {
  params: { course_id: string };
}) {
  const course = await GetCourseDetails(params.course_id);
  if (!course) {
    return <div className="text-center py-10">Course not found.</div>;
  }

  return (
    <div className="container p-4 mx-auto py-10 max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Image */}
        <div className="col-span-1 flex justify-center items-start">
          <Card className="w-full max-w-xs p-0 overflow-hidden">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-56 object-cover rounded-t-xl"
            />
          </Card>
        </div>
        {/* Middle: Details */}
        <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">
                {course.title}
              </CardTitle>
              <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2 text-sm">
                <div>
                  <span className="font-semibold">Category:</span>{" "}
                  <span className="bg-gray-200 px-2 py-1 rounded-full text-xs">
                    {course?.category_name}
                  </span>
                </div>
              </div>
              {/* Lessons List */}
              <LessonList lessons={course?.lessons || []} />
            </CardContent>
          </Card>
        </div>
        {/* Right: Enroll Button */}
        <div className="col-span-1 flex flex-col items-start justify-start">
          <div className="flex flex-row items-center mb-4 text-left">
            <p className="font-semibold">Price:</p> ${course.price}
          </div>
          <Enroll_Button
            course_id={params?.course_id}
            isEnrolled={course?.isEnrolled}
          />
        </div>
      </div>
    </div>
  );
}
