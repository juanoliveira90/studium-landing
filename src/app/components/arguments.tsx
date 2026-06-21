"use client"
import { Calendar, FolderBookmark, MoveRight, NotepadText } from "lucide-react"
import { useState } from "react"

export default function Arguments()
{
  const [hoveredFeature, setHoveredFeature] = useState<string | null>('schedule_preview')
  const currentPreview = hoveredFeature + ".png"

  return (
    <div className="flex flex-col lg:flex-row gap-6  px-4 py-7 lg:mt-24 lg:px-16 lg:py-12 lg:gap-12">
      <div className="flex-1 lg:ml-56">
         {/* Eyebrow */}
        <p className="text-xs tracking-[0.2em] text-[#a08c5b] uppercase mb-3">
          Built for students.
        </p>

        <h2 className="font-serif text-3xl max-w-xl md:text-6xl font-semibold leading-tight text-stone-800 mb-4 md:mb-6">
          Everything you need to stay on track.
        </h2>
        <p className="font-sans text-stone-600 text-base md:text-xl font-medium font-lg mb-8 md:mb-10">
          Create routines, organize tasks, take notes and follow your progress.
        </p>

        {/* Feature list */}
        <div className="flex flex-col gap-4 mb-10">
          {/* Feature */}
          <div className="flex flex-row gap-6 mt-2 transition-all hover:p-4" onMouseEnter={() => setHoveredFeature('schedule_preview')}>
            {/* Icon */}
            <div className="flex items-start gap-4">
              <Calendar size={36}/>
            </div>
            {/* Text */}
            <div className="flex flex-col">
              <h3 className="text-sm font-medium mb-1">Weekly Schedule</h3>
              <p className="text-sm">See your week at glance and plan your time with intention</p>
            </div>
          </div>

          {/* Feature */}
          <div className="flex flex-row gap-6 mt-6 transition-all hover:p-4" onMouseEnter={() => setHoveredFeature('study-plan_preview')}>
            {/* Icon */}
            <div className="flex items-start gap-4">
              <FolderBookmark size={36}/>
            </div>
            {/* Text */}
            <div className="flex flex-col">
              <h3 className="text-sm font-medium mb-1">Study Plan</h3>
              <p className="text-sm">Break your subjects into actionable steps</p>
            </div>
          </div>
          
          {/* Feature */}
          <div className="flex flex-row gap-6 mt-6 transition-all hover:p-4" onMouseEnter={() => setHoveredFeature('notes_preview')}>
            {/* Icon */}
            <div className="flex items-start gap-4">
              <NotepadText size={36}/>
            </div>
            {/* Text */}
            <div className="flex flex-col">
              <h3 className="text-sm font-medium mb-1">Notes</h3>
              <p className="text-sm">Take notes of what's important</p>
            </div>
          </div>
        
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6 mt-12">
            <button className="cursor-pointer inline-flex items-center justify-center gap-2 text-sm">
              Explore all features
              <MoveRight className="h-4 w-4 translate-y-0.5"/>
            </button>
          </div>
        </div>
        
      </div>

      {/* Preview */}
      <div className="hidden lg:block flex-2">
        {currentPreview && (
          <img
            src={currentPreview}
            alt="Studium Preview"
            className="h-full w-auto object-contain transition-opacity duration-300"
          />
        )}
      </div>
    </div>
  )
}