import React from "react";

export default function EditCourse({
  params: { course_id },
}: {
  params: { course_id: string };
}) {
  return <div>{course_id}</div>;
}
