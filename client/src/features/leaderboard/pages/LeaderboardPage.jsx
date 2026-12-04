// src/features/leaderboard/pages/LeaderboardPage.jsx

import { useState } from "react";

const leaderboardData = [
  {
    rank: 1,
    username: "CodeMaster",
    rating: 2850,
    wins: 142,
    battles: 160,
  },
  {
    rank: 2,
    username: "AlgoKing",
    rating: 2720,
    wins: 130,
    battles: 151,
  },
  {
    rank: 3,
    username: "BugHunter",
    rating: 2685,
    wins: 121,
    battles: 149,
  },
  {
    rank: 4,
    username: "DevNinja",
    rating: 2540,
    wins: 110,
    battles: 142,
  },
  {
    rank: 5,
    username: "AIWarrior",
    rating: 2480,
    wins: 102,
    battles: 135,
  },
  {
    rank: 6,
    username: "ReactHero",
    rating: 2410,
    wins: 95,
    battles: 128,
  },
];

export default function LeaderboardPage() {
  const [search, setSearch] = useState("");

  const filteredUsers =
    leaderboardData.filter((user) =>
      user.username
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="cc-page-shell min-h-screen bg-transparent text-white p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            🏆 Leaderboard
          </h1>

          <p className="text-gray-400 mt-2">
            Compete with top developers around the world.
          </p>
        </div>

        {/* Search */}

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search player..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full md:w-96 bg-[#111d1c]/85 border border-white/[0.09] rounded-xl px-4 py-3 outline-none focus:border-emerald-400"
          />
        </div>

        {/* Top 3 */}

        <div className="grid md:grid-cols-3 gap-6 mb-12">

          {/* 2nd */}

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
            <div className="text-5xl mb-4">
              🥈
            </div>

            <h3 className="text-xl font-semibold">
              {leaderboardData[1].username}
            </h3>

            <p className="text-emerald-300 mt-2">
              {leaderboardData[1].rating} Rating
            </p>
          </div>

          {/* 1st */}

          <div className="bg-gradient-to-br from-emerald-400/15 to-teal-500/5 border border-emerald-300/25 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-4">
              👑
            </div>

            <h3 className="text-2xl font-bold">
              {leaderboardData[0].username}
            </h3>

            <p className="text-emerald-200 mt-2">
              {leaderboardData[0].rating} Rating
            </p>
          </div>

          {/* 3rd */}

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
            <div className="text-5xl mb-4">
              🥉
            </div>

            <h3 className="text-xl font-semibold">
              {leaderboardData[2].username}
            </h3>

            <p className="text-blue-400 mt-2">
              {leaderboardData[2].rating} Rating
            </p>
          </div>
        </div>

        {/* Table */}

        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#142320]">
              <tr>
                <th className="text-left p-4">
                  Rank
                </th>

                <th className="text-left p-4">
                  Player
                </th>

                <th className="text-left p-4">
                  Rating
                </th>

                <th className="text-left p-4">
                  Wins
                </th>

                <th className="text-left p-4">
                  Battles
                </th>

                <th className="text-left p-4">
                  Win Rate
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => {
                const winRate =
                  (
                    (user.wins /
                      user.battles) *
                    100
                  ).toFixed(1);

                return (
                  <tr
                    key={user.rank}
                    className="border-t border-white/[0.07] hover:bg-emerald-300/[0.04]"
                  >
                    <td className="p-4 font-bold">
                      #{user.rank}
                    </td>

                    <td className="p-4">
                      {user.username}
                    </td>

                    <td className="p-4 text-yellow-400">
                      {user.rating}
                    </td>

                    <td className="p-4">
                      {user.wins}
                    </td>

                    <td className="p-4">
                      {user.battles}
                    </td>

                    <td className="p-4 text-emerald-300">
                      {winRate}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}