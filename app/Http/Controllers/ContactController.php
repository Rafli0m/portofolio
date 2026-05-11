<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Services\PythonPortfolioAnalyzer;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class ContactController extends Controller
{
    public function store(Request $request, PythonPortfolioAnalyzer $analyzer)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'subject' => ['nullable', 'string', 'max:160'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
        ]);

        $analysis = $analyzer->analyze($validated);

        $message = ContactMessage::create([
            ...$validated,
            'category' => $analysis['category'] ?? 'general',
            'priority' => $analysis['priority'] ?? 1,
            'analysis' => $analysis,
        ]);

        return response()->json([
            'message' => 'Pesan tersimpan. Rafli akan membalas secepatnya.',
            'id' => $message->id,
            'analysis' => $analysis,
        ], Response::HTTP_CREATED);
    }
}
