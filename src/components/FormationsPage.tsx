import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, Clock, Star, Users, CheckCircle2, PlayCircle, X } from 'lucide-react';
import { COURSES, CourseItem, formatFcfa } from '../data/creativhubData';

export const FormationsPage: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);

  const handleEnroll = (courseId: string) => {
    setEnrolledIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
  };

  return (
    <div className="min-h-[75vh]">
      <section className="bg-[#051029] text-white py-7 sm:py-10 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="font-display font-bold text-[23px] sm:text-[34px] tracking-tight">
            Formations &amp; Masterclasses
          </h1>
          <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[15px] text-slate-300 max-w-2xl">
            Montez en compétences avec les meilleurs praticiens du continent : design, vidéo, code mobile et acquisition digitale.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COURSES.map((course, idx) => {
            const isEnrolled = enrolledIds.includes(course.id);
            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-[0_2px_12px_rgba(11,23,54,0.04)] hover:shadow-[0_14px_30px_rgba(11,23,54,0.1)] transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div
                    className="p-4 sm:p-6 text-white relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${course.accentFrom}, ${course.accentTo})`,
                    }}
                  >
                    <div className="text-[11.5px] sm:text-[12px] font-medium text-white/85">
                      {course.category} · {course.level}
                    </div>
                    <h2 className="mt-1.5 sm:mt-2 font-display font-bold text-[17.5px] sm:text-[20px] leading-snug">
                      {course.title}
                    </h2>
                    <p className="mt-1.5 sm:mt-2 text-[12.5px] sm:text-[13px] text-white/85">
                      Par {course.instructor} — {course.instructorRole}
                    </p>
                  </div>

                  <div className="p-4 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-slate-600 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-slate-400" />
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-slate-400" />
                        {course.lessonsCount} leçons
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B1736]">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        {course.rating.toFixed(1)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-slate-400" />
                        {course.studentsCount} inscrits
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2 text-[13.5px] text-slate-600">
                      {course.syllabus.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <PlayCircle className="w-4 h-4 text-[#1D63FF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-4 sm:px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11.5px] text-slate-400 block">Accès à vie</span>
                    <span className="font-display font-extrabold text-[18px] sm:text-[19px] text-[#0B1736] tabular-nums">
                      {formatFcfa(course.priceFcfa)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCourse(course)}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:border-[#1D63FF] text-[13px] font-semibold text-[#0B1736] transition-colors cursor-pointer"
                    >
                      Programme
                    </motion.button>
                    {isEnrolled ? (
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-[13px] font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        Inscrit
                      </span>
                    ) : (
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleEnroll(course.id)}
                        className="px-4 py-2 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                      >
                        S&apos;inscrire
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="absolute inset-0 bg-[#051029]/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <p className="text-[12px] font-semibold text-[#1D63FF]">
                    {selectedCourse.category} · {selectedCourse.duration}
                  </p>
                  <h3 className="font-display font-bold text-[19px] text-[#0B1736] mt-0.5">
                    {selectedCourse.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {selectedCourse.syllabus.map((mod, i) => (
                  <div
                    key={mod}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#1D63FF]/10 text-[#1D63FF] font-display font-bold text-[13px] flex items-center justify-center shrink-0">
                      0{i + 1}
                    </span>
                    <span className="text-[14px] font-medium text-[#0B1736]">{mod}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  handleEnroll(selectedCourse.id);
                  setSelectedCourse(null);
                }}
                className="w-full py-3 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[14.5px] transition-colors cursor-pointer"
              >
                Rejoindre la formation ({formatFcfa(selectedCourse.priceFcfa)})
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
