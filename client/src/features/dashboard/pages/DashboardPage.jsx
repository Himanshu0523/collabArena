import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Swords, Trophy } from 'lucide-react';
import Card from '@/shared/components/Card/Card';
import StatsOverview from "../components/StatsOverview";
import RecentBattles from '../components/RecentBattles';
import ActivityFeed from "../components/ActivityFeed";


export default function DashboardPage()  {
    const { user } = useSelector((state) => state.auth);
    const displayName = user?.displayName || user?.name || user?.username || user?.email?.split('@')[0] || 'Developer';

    return (
        <div className="min-h-screen bg-transparent text-white px-4 py-8 sm:px-6 lg:py-10">
            <div className='mx-auto max-w-7xl'>
                <div className="mb-8 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/10 via-slate-900/70 to-cyan-500/[0.06] p-6 shadow-2xl shadow-black/20 sm:p-8">
                    <h1 className='text-3xl font-bold tracking-tight sm:text-4xl'>
                        Welcome back, {displayName}!
                    </h1>
                    <p className='text-gray-400 mt-1'>Ready for today's challenge?</p>
                </div>

                <div className='mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
                    <Link to='/arena'>
                        <Card hover className="text-center">
                            <span className='mb-3 inline-flex rounded-xl bg-indigo-500/15 p-3 text-indigo-300'><Swords size={25} /></span>
                            <h3 className='text-white font-semibold'>Practise</h3>
                            <p className='text-grey-400 text-sm mt-1'>Solve problems solo</p>
                        </Card>
                    </Link>
                    <Link to='/leaderboard'>
                        <Card hover className="text-center">
                            <span className='mb-3 inline-flex rounded-xl bg-amber-500/15 p-3 text-amber-300'><Trophy size={25} /></span>
                            <h3 className="text-gray-300 text-sm mt-1">Leaderboard</h3>
                            <p className='text-grey-400 text-sm mt-1'>View rankings</p>
                        </Card>
                    </Link>
                </div>
                <StatsOverview />
                <div className='mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2'>
                    <RecentBattles />
                    <ActivityFeed  />
                </div>
            </div>
        </div>
    )
}