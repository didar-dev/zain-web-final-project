"use client";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export interface Lesson {
  id: number;
  name: string;
  video_url?: string;
  order: number;
}

interface LessonListProps {
  lessons: Lesson[];
}

const LessonList: React.FC<LessonListProps> = ({ lessons }) => {
  const [selected, setSelected] = React.useState<Lesson | null>(null);
  return (
    <div className="space-y-4">
      {lessons.map((lesson) => (
        <div
          key={lesson.id}
          className="p-4 border rounded-lg flex items-center justify-between"
        >
          <div>
            <div className="font-semibold">
              {lesson.order}. {lesson.name}
            </div>
            {lesson.video_url && (
              <a
                href={lesson.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline text-sm"
              >
                Watch Video
              </a>
            )}
          </div>
          {lesson.video_url && (
            <button
              className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/80"
              onClick={() => setSelected(lesson)}
            >
              Play
            </button>
          )}
        </div>
      ))}

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="w-screen min-w-screen h-screen flex flex-row gap-4">
          {/* Left side: Current lesson */}
          <div className="flex-1 p-4 border-r flex flex-col">
            <DialogHeader>
              <DialogTitle>{selected?.name}</DialogTitle>
              <DialogDescription></DialogDescription>
            </DialogHeader>
            {selected?.video_url ? (
              <div className="h-full min-h-[60vh] mt-4">
                <iframe
                  width="100%"
                  height="100%"
                  className="h-full"
                  src={selected.video_url}
                  title={selected.name}
                ></iframe>
              </div>
            ) : (
              <p>No video available for this lesson.</p>
            )}
          </div>
          {/* Right side: Other lessons */}
          <div className="w-[350px] p-4 overflow-y-auto">
            <h3 className="font-bold mb-2">Other Lessons</h3>
            <ul className="space-y-2">
              {lessons.map((lesson) => (
                <li key={lesson.id}>
                  <button
                    className={`w-full text-left p-2 border rounded hover:bg-primary/10 
                    ${selected?.id === lesson.id ? "bg-primary/20" : ""}`}
                    disabled={selected?.id === lesson.id}
                    onClick={() => setSelected(lesson)}
                  >
                    {lesson.order}. {lesson.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LessonList;
