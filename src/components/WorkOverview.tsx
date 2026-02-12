import { projects } from '../data/projects';

interface WorkOverviewProps {
  onBack: () => void;
}

const WorkOverview = ({ onBack }: WorkOverviewProps) => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <button
              onClick={onBack}
              className="flex items-center text-primary hover:text-white transition-colors mb-2 cursor-pointer"
            >
              <span className="material-icons-round mr-2">arrow_back</span>
              Back to Metal Works Home
            </button>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Labs Work Overview</h1>
          </div>
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <span className="text-sm text-slate-400 block mb-1">Total Projects</span>
            <span className="text-2xl font-bold text-primary">{projects.length}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-lg shadow-xl overflow-hidden border border-slate-200 dark:border-white/10">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-white/10">
              <thead className="bg-slate-50 dark:bg-white/5">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Project</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Category</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Due Date</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-transparent divide-y divide-slate-200 dark:divide-white/10">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {project.img && (
                          <img className="h-10 w-10 rounded-full object-cover mr-3" src={project.img} alt="" />
                        )}
                        <div className="text-sm font-medium text-slate-900 dark:text-white">{project.title}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                        ${project.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                          project.status === 'In-Progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                          project.status === 'Completed' ? 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200' :
                          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">
                      {project.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">
                      {project.dueDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkOverview;
