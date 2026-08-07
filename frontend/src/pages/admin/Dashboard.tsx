import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mentorService } from '../../services/mentorService';
import { studentService } from '../../services/studentService';
import { resourceService } from '../../services/resourceService';
import { highlightService } from '../../services/highlightService';
import { testimonialService } from '../../services/testimonialService';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    mentors: 0,
    students: 0,
    resources: 0,
    highlights: 0,
    testimonials: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [mentors, students, resources, highlights, testimonials] = await Promise.all([
          mentorService.getAll(),
          studentService.getAll(),
          resourceService.getAll(),
          highlightService.getAll(),
          testimonialService.getAll(),
        ]);

        setStats({
          mentors: mentors.length,
          students: students.length,
          resources: resources.length,
          highlights: highlights.length,
          testimonials: testimonials.length,
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { label: 'Mentors', count: stats.mentors, icon: 'school', color: 'bg-emerald-50 text-emerald-700 border-emerald-100', path: '/admin/mentors' },
    { label: 'Students', count: stats.students, icon: 'group', color: 'bg-indigo-50 text-indigo-700 border-indigo-100', path: '/admin/students' },
    { label: 'Resources', count: stats.resources, icon: 'folder_open', color: 'bg-amber-50 text-amber-700 border-amber-100', path: '/admin/resources' },
    { label: 'Highlights', count: stats.highlights, icon: 'gallery_thumbnail', color: 'bg-rose-50 text-rose-700 border-rose-100', path: '/admin/highlights' },
    { label: 'Testimonials', count: stats.testimonials, icon: 'chat', color: 'bg-sky-50 text-sky-700 border-sky-100', path: '/admin/testimonials' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline-lg text-headline-lg text-primary">Dashboard Overview</h1>
        <p className="text-on-surface-variant font-body-md mt-1">
          Welcome to the LSPP admin console. Here is a summary of the site content:
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.label}
              className={`p-6 rounded-2xl border flex items-center justify-between shadow-sm hover-lift ${card.color}`}
            >
              <div>
                <span className="font-bold text-3xl block">{card.count}</span>
                <span className="font-semibold text-body-md mt-1 block">{card.label}</span>
              </div>
              <div className="flex flex-col items-end gap-4">
                <span className="material-symbols-outlined text-4xl opacity-80">{card.icon}</span>
                <Link
                  to={card.path}
                  className="text-xs font-bold hover:underline flex items-center gap-1 opacity-90"
                >
                  Manage <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
