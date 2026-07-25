<?php

namespace App\Http\Controllers;

use App\Models\Badge;
use App\Models\Progress;
// For task import
use App\Models\Task;
use Illuminate\Http\Request;

class ProgressController extends Controller
{
    public function sync(Request $request)
    {
        $request->validate([
            'xp' => 'required|integer',
            'streak' => 'required|integer',
            'focused_time' => 'required|integer',
            'tasks' => 'sometimes|array',
            'tasks.*.title' => 'required|string|max:255',
            'tasks.*.description' => 'nullable|string',
            'tasks.*.priority' => 'required|string|in:High,Medium,Low',
            'tasks.*.status' => 'required|string|in:To Do,In Progress,Done',
        ]);

        $user = $request->user();
        
        // Update user progress (merge offline stats if they are higher)
        $progress = $user->progress ?: new Progress(['user_id' => $user->id]);
        $progress->xp = max($progress->xp, $request->xp);
        $progress->streak = max($progress->streak, $request->streak);
        $progress->focused_time = max($progress->focused_time, $request->focused_time);
        $progress->save();

        // Optional bulk task import
        if ($request->has('tasks')) {
            foreach ($request->tasks as $taskData) {
                // Check if duplicate title exists
                $exists = $user->tasks()->where('title', $taskData['title'])->exists();
                if (!$exists) {
                    $user->tasks()->create([
                        'title' => $taskData['title'],
                        'description' => $taskData['description'] ?? '',
                        'priority' => $taskData['priority'],
                        'status' => $taskData['status'],
                    ]);
                }
            }
        }

        return response()->json([
            'progress' => $progress,
            'badges' => $user->badges,
            'tasks' => $user->tasks,
        ]);
    }

    public function addXp(Request $request)
    {
        $request->validate([
            'xp' => 'required|integer',
            'focused_time' => 'sometimes|integer',
        ]);

        $user = $request->user();
        $progress = $user->progress ?: new Progress(['user_id' => $user->id]);
        
        $progress->xp += $request->xp;
        if ($request->has('focused_time')) {
            $progress->focused_time += $request->focused_time;
        }
        
        if ($request->xp > 0 && $progress->streak == 0) {
            $progress->streak = 1;
        }

        $progress->save();

        // Check for new badges
        $newBadges = [];

        // Badge 1: Focused Mind (unlocked after 125 minutes of focus, i.e., 5 pomodoro sessions)
        if ($progress->focused_time >= 125) {
            $badgeExists = $user->badges()->where('badge_type', 'Focused Mind')->exists();
            if (!$badgeExists) {
                $badge = $user->badges()->create(['badge_type' => 'Focused Mind']);
                $newBadges[] = $badge;
            }
        }

        // Badge 2: Early Bird (unlocked when XP exceeds 500)
        if ($progress->xp >= 500) {
            $badgeExists = $user->badges()->where('badge_type', 'Early Bird')->exists();
            if (!$badgeExists) {
                $badge = $user->badges()->create(['badge_type' => 'Early Bird']);
                $newBadges[] = $badge;
            }
        }

        return response()->json([
            'progress' => $progress,
            'new_badges' => $newBadges,
            'all_badges' => $user->badges,
        ]);
    }
}
