<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Badge extends Model
{
    protected $fillable = [
        'user_id',
        'badge_type',
        'unlocked_at',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
