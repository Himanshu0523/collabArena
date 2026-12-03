import Card from "@/shared/components/Card/Card";
import EmptyState from "@/shared/components/EmptyState/EmptyState";
import { Activity } from "lucide-react";

export default function ActivityFeed() {
  return (
    <Card className="surface-card border-white/[0.07] bg-transparent p-6">
      <div className="mb-4 flex items-center gap-2"><Activity size={17} className="text-cyan-200" /><h3 className="text-base font-bold text-white">Activity</h3></div>
      <EmptyState icon={<Activity size={22} />} title="Nothing to show yet" description="Real account activity will appear here when activity events are available." />
    </Card>
  );
}
