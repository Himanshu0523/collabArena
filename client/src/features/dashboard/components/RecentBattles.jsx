import Card from "@/shared/components/Card/Card";
import EmptyState from "@/shared/components/EmptyState/EmptyState";
import { Link } from "react-router-dom";
import { ArrowRight, Swords } from "lucide-react";

export default function RecentBattles() {
  return (
    <Card className="surface-card border-white/[0.07] bg-transparent p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-white">Recent battles</h3>
        <Link to="/arena" className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200">Open arena <ArrowRight size={13} /></Link>
      </div>
      <EmptyState icon={<Swords size={22} />} title="No battle history available" description="Your completed battles will appear here once battle history is connected." />
    </Card>
  );
}
