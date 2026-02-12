import { projects } from '../data/projects';

const StatusWidget = () => {
  const activeProjects = projects.filter(
    (p) => p.status === 'Active' || p.status === 'In-Progress'
  );

  return (
    <section className="py-12 bg-background-light dark:bg-background-dark border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
             <span className="text-primary font-bold tracking-widest uppercase text-sm">Status at a Glance</span>
             <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">Active Projects</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeProjects.map((project) => (
            <div key={project.id} className="group bg-white dark:bg-white/5 rounded-lg overflow-hidden border border-slate-200 dark:border-white/10 hover:border-primary/50 transition-colors cursor-pointer">
              {project.img && (
                <div className="h-32 overflow-hidden relative">
                   <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                   />
                   <div className="absolute top-2 right-2">
                      <span className={`px-2 py-1 text-xs font-bold rounded shadow-sm
                        ${project.status === 'Active' ? 'bg-green-100 text-green-800' :
                          'bg-blue-100 text-blue-800'}`}>
                        {project.status}
                      </span>
                   </div>
                </div>
              )}
              <div className="p-4">
                <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1 truncate">{project.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{project.category}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                  <span>Due: {project.dueDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatusWidget;
