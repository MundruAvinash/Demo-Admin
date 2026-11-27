import { activities } from "../data/dashboardData";

export default function RecentActivities() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">
          Recent Activities
        </h3>

        <button className="text-xs text-slate-500">
          Show More
        </button>
      </div>

      <div className="relative space-y-4">
        <div className="absolute bottom-4 left-5 top-4 w-px bg-slate-200" />

        {activities.map((activity) => (
          <div
            key={activity.name}
            className="relative flex gap-3"
          >
            <img
              src={activity.avatar}
              alt={activity.name}
              className="relative z-10 h-10 w-10 rounded-full
                border-2 border-white object-cover"
            />

            <div className="flex-1 rounded-xl border
              border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-700">
                  {activity.name}
                </p>

                <p className="text-[10px] text-slate-400">
                  {activity.time}
                </p>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                {activity.action}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center text-[10px] text-slate-400">
        12 November
      </div>
    </div>
  );
}