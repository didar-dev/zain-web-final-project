import React from "react";

export default function page({ params }: { params: { course_id: string } }) {
  return <div>Course ID: {params.course_id}</div>;
}
