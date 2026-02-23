<?php

namespace App\Http\Controllers\Blog;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\JsonResponse;

class ShowController extends Controller
{
    public function __invoke(Blog $blog): JsonResponse
    {
        return response()->json($blog);
    }
}
