import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Card from '@/shared/components/Card/Card';
import StatsOverview from "../components/StatsOverview";
import RecentBattles from '../components/RecentBattles';
import ActivityFeed from "../components/ActivityFeed";


export default function DashboardPage()  {
    const { user } = useSelector((state) => state.auth);

    return (
        <div className="min-h-screen bg-grey-950 text-white p-6">
            <div className='max-w-7xl mx-auto'>
                <div className="mb-8">
                    <h1 className='text-3xl font-bold'>
                        Welcome back, {user?.username || 'Coder'}!
                    </h1>
                    <p className='text-gray-400 mt-1'>Ready for today's challenge?</p>
                </div>

                <div className='grid grid-cols-3 gap-4 mb-8'>
                    <Link to='/arena'>
                        <Card hover className="text-center">
                            <span className='text-4xl mb-3 block'>Battle</span>
                            <h3 className='text-white font-semibold'>Practise</h3>
                            <p className='text-grey-400 text-sm mt-1'>Solve problems solo</p>
                        </Card>
                    </Link>
                    <Link to='/leaderboard'>
                        <Card hover className="text-center">
                            <span className='text-4xl mb-3 block'>Trophy</span>
                            <h3 className="text-grey-400 text-sm-mt-1">LeaderBoard</h3>
                            <p className='text-grey-400 text-sm mt-1'>View rankings</p>
                        </Card>
                    </Link>
                </div>
                <StatsOverview />
                <div className='grid grid-cols-2 gap-6 mt-6'>
                    <RecentBattles />
                    <ActivityFeed  />
                </div>
            </div>
        </div>
    )
}