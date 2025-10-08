"use client";
import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
type FormValues = {
  title: string;
  description: string;
  price?: number;
  image?: FileList;
};

export default function Page() {
  const [Categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [lessons, setLessons] = useState<
    { name: string; description: string; video_url: string }[]
  >([]);
  const [lessonInput, setLessonInput] = useState<{
    name: string;
    description: string;
    video_url: string;
  }>({ name: "", description: "", video_url: "" });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    const accessToken = Cookies.get("accessToken");
    const formdata = new FormData();
    formdata.append("title", data.title);
    formdata.append("description", data.description);
    if (data.price) formdata.append("price", data.price.toString());
    if (data.image && data.image[0]) formdata.append("image", data.image[0]);
    if (selectedCategory)
      formdata.append("category_id", selectedCategory.toString());
    formdata.append("lessons", JSON.stringify(lessons));

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/admin/courses/create`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formdata,
      }
    );

    const result = await res.json();
    if (result?.success) {
      toast.success("Course created successfully!");
      reset();
      setLessons([]);
      setSelectedCategory(null);
    }
  };

  const fetchcategories = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/categories`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      if (data?.success) {
        setCategories(data.data);
      } else {
        // fallback example
        setCategories([
          { id: 1, name: "Linux" },
          { id: 2, name: "Typescript" },
          { id: 3, name: "Javascript" },
        ]);
      }
    } catch (error) {
      setCategories([
        { id: 1, name: "Linux" },
        { id: 2, name: "Typescript" },
        { id: 3, name: "Javascript" },
      ]);
      console.error("Error fetching categories:", error);
    }
  };
  useEffect(() => {
    fetchcategories();
  }, []);

  return (
    <div className="flex flex-col w-full">
      <h1 className="text-2xl font-bold mb-4">Create New Course</h1>

      <div className="flex flex-row gap-6 items-start min-w-1/2 w-1/2">
        <form className="space-y-4 w-full " onSubmit={handleSubmit(onSubmit)}>
          {/* Category Selection */}
          <div>
            <label className="block mb-1 font-medium">Category</label>
            <Select
              value={selectedCategory?.toString() || ""}
              onValueChange={(value) => setSelectedCategory(Number(value))}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {Categories.map((cat) => (
                  <SelectItem
                    key={cat.id}
                    value={cat.id.toString()}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Title */}
          <div>
            <Input
              type="text"
              placeholder="Course Title"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <Textarea
              placeholder="Course Description"
              {...register("description", {
                required: "Description is required",
              })}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Price */}
          <Input
            type="number"
            placeholder="Course Price"
            {...register("price", { valueAsNumber: true })}
          />

          {/* Image */}
          <Input type="file" accept="image/*" {...register("image")} />

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Course"}
          </Button>
        </form>
        {/* Lessons Section */}
        <div className="border rounded p-3 mb-2 min-w-1/2 w-1/2">
          <h2 className="font-semibold mb-2">Lessons</h2>
          <div className="flex flex-col gap-2 mb-2 w-full">
            <Input
              type="text"
              placeholder="Lesson Name"
              value={lessonInput.name}
              onChange={(e) =>
                setLessonInput({ ...lessonInput, name: e.target.value })
              }
            />
            <Textarea
              placeholder="Lesson Description"
              value={lessonInput.description}
              onChange={(e) =>
                setLessonInput({ ...lessonInput, description: e.target.value })
              }
            />
            <Input
              type="text"
              placeholder="Video URL"
              value={lessonInput.video_url}
              onChange={(e) =>
                setLessonInput({ ...lessonInput, video_url: e.target.value })
              }
            />
            <Button
              type="button"
              onClick={() => {
                if (
                  lessonInput.name &&
                  lessonInput.description &&
                  lessonInput.video_url
                ) {
                  setLessons([...lessons, lessonInput]);
                  setLessonInput({ name: "", description: "", video_url: "" });
                } else {
                  toast.error("Please fill all lesson fields");
                }
              }}
            >
              Add Lesson
            </Button>
          </div>
          {/* List of added lessons */}
          {lessons.length > 0 && (
            <ul className="list-disc pl-5">
              {lessons.map((lesson, idx) => (
                <li key={idx} className="mb-1">
                  <span className="font-medium">{lesson.name}</span> -{" "}
                  {lesson.description} (
                  <a
                    href={lesson.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    Video
                  </a>
                  )
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    className="ml-2 px-2 py-0 text-xs"
                    onClick={() =>
                      setLessons(lessons.filter((_, i) => i !== idx))
                    }
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
