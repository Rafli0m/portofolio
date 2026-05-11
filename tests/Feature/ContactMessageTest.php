<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactMessageTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_endpoint_stores_message_with_python_analysis(): void
    {
        $response = $this->postJson('/contact', [
            'name' => 'Rafli',
            'email' => 'rafli@example.com',
            'subject' => 'Laravel Python dashboard',
            'message' => 'Saya butuh aplikasi Laravel dengan Python machine learning dan database MySQL urgent.',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('analysis.category', 'web_app')
            ->assertJsonPath('analysis.priority', 3);

        $message = ContactMessage::query()->firstOrFail();

        $this->assertSame('Rafli', $message->name);
        $this->assertContains('laravel', $message->analysis['technologies']);
        $this->assertContains('python', $message->analysis['technologies']);
    }
}
