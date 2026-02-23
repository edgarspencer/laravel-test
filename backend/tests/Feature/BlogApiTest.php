<?php

namespace Tests\Feature;

use App\Models\Blog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BlogApiTest extends TestCase
{
    use RefreshDatabase;

    // -------------------------------------------------------
    // INDEX
    // -------------------------------------------------------

    public function test_can_list_blogs(): void
    {
        Blog::factory(3)->create();

        $response = $this->getJson('/api/blogs');

        $response->assertOk()
            ->assertJsonCount(3, 'data');
    }

    public function test_list_returns_empty_array_when_no_blogs(): void
    {
        $response = $this->getJson('/api/blogs');

        $response->assertOk()
            ->assertJsonCount(0, 'data');
    }

    public function test_blogs_are_listed_in_latest_first_order(): void
    {
        Blog::factory()->create(['title' => 'Oldest', 'created_at' => now()->subDays(2)]);
        Blog::factory()->create(['title' => 'Newest', 'created_at' => now()]);

        $response = $this->getJson('/api/blogs');

        $response->assertOk();
        $this->assertEquals('Newest', $response->json('data.0.title'));
        $this->assertEquals('Oldest', $response->json('data.1.title'));
    }

    public function test_list_returns_correct_json_structure(): void
    {
        Blog::factory()->create();

        $response = $this->getJson('/api/blogs');

        $response->assertOk()
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'title', 'content', 'created_at', 'updated_at'],
                ],
                'current_page',
                'last_page',
                'per_page',
                'total',
            ]);
    }

    // -------------------------------------------------------
    // SHOW
    // -------------------------------------------------------

    public function test_can_show_a_blog(): void
    {
        $blog = Blog::factory()->create();

        $response = $this->getJson("/api/blogs/{$blog->id}");

        $response->assertOk()
            ->assertJsonFragment([
                'id' => $blog->id,
                'title' => $blog->title,
                'content' => $blog->content,
            ]);
    }

    public function test_show_returns_correct_json_structure(): void
    {
        $blog = Blog::factory()->create();

        $response = $this->getJson("/api/blogs/{$blog->id}");

        $response->assertOk()
            ->assertJsonStructure(['id', 'title', 'content', 'created_at', 'updated_at']);
    }

    public function test_show_returns_404_for_nonexistent_blog(): void
    {
        $response = $this->getJson('/api/blogs/999');

        $response->assertNotFound();
    }

    // -------------------------------------------------------
    // STORE
    // -------------------------------------------------------

    public function test_can_create_a_blog(): void
    {
        $payload = [
            'title' => 'My New Blog',
            'content' => 'This is the content.',
        ];

        $response = $this->postJson('/api/blogs', $payload);

        $response->assertCreated()
            ->assertJsonFragment($payload);

        $this->assertDatabaseHas('blogs', $payload);
    }

    public function test_create_returns_correct_json_structure(): void
    {
        $response = $this->postJson('/api/blogs', [
            'title' => 'Test',
            'content' => 'Content',
        ]);

        $response->assertCreated()
            ->assertJsonStructure(['id', 'title', 'content', 'created_at', 'updated_at']);
    }

    public function test_create_validates_required_fields(): void
    {
        $response = $this->postJson('/api/blogs', []);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['title', 'content']);
    }

    public function test_create_validates_title_must_be_string(): void
    {
        $response = $this->postJson('/api/blogs', [
            'title' => 123,
            'content' => 'Content',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['title']);
    }

    public function test_create_validates_content_must_be_string(): void
    {
        $response = $this->postJson('/api/blogs', [
            'title' => 'Title',
            'content' => 123,
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['content']);
    }

    public function test_create_validates_title_max_length(): void
    {
        $response = $this->postJson('/api/blogs', [
            'title' => str_repeat('a', 256),
            'content' => 'Content',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['title']);
    }

    public function test_create_accepts_title_at_max_length(): void
    {
        $response = $this->postJson('/api/blogs', [
            'title' => str_repeat('a', 255),
            'content' => 'Content',
        ]);

        $response->assertCreated();
        $this->assertDatabaseHas('blogs', ['title' => str_repeat('a', 255)]);
    }

    public function test_create_ignores_extra_fields(): void
    {
        $response = $this->postJson('/api/blogs', [
            'title' => 'Title',
            'content' => 'Content',
            'unexpected_field' => 'should be ignored',
        ]);

        $response->assertCreated();
        $this->assertDatabaseMissing('blogs', ['unexpected_field' => 'should be ignored']);
    }

    // -------------------------------------------------------
    // UPDATE
    // -------------------------------------------------------

    public function test_can_update_a_blog(): void
    {
        $blog = Blog::factory()->create();

        $payload = [
            'title' => 'Updated Title',
            'content' => 'Updated content.',
        ];

        $response = $this->putJson("/api/blogs/{$blog->id}", $payload);

        $response->assertOk()
            ->assertJsonFragment($payload);

        $this->assertDatabaseHas('blogs', $payload);
    }

    public function test_update_persists_changes_in_database(): void
    {
        $blog = Blog::factory()->create([
            'title' => 'Original Title',
            'content' => 'Original content.',
        ]);

        $this->putJson("/api/blogs/{$blog->id}", [
            'title' => 'Changed Title',
            'content' => 'Changed content.',
        ]);

        $blog->refresh();
        $this->assertEquals('Changed Title', $blog->title);
        $this->assertEquals('Changed content.', $blog->content);
    }

    public function test_update_returns_correct_json_structure(): void
    {
        $blog = Blog::factory()->create();

        $response = $this->putJson("/api/blogs/{$blog->id}", [
            'title' => 'Updated',
            'content' => 'Updated content.',
        ]);

        $response->assertOk()
            ->assertJsonStructure(['id', 'title', 'content', 'created_at', 'updated_at']);
    }

    public function test_update_validates_required_fields(): void
    {
        $blog = Blog::factory()->create();

        $response = $this->putJson("/api/blogs/{$blog->id}", []);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['title', 'content']);
    }

    public function test_update_validates_title_max_length(): void
    {
        $blog = Blog::factory()->create();

        $response = $this->putJson("/api/blogs/{$blog->id}", [
            'title' => str_repeat('a', 256),
            'content' => 'Content',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['title']);
    }

    public function test_update_validates_title_must_be_string(): void
    {
        $blog = Blog::factory()->create();

        $response = $this->putJson("/api/blogs/{$blog->id}", [
            'title' => 123,
            'content' => 'Content',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['title']);
    }

    public function test_update_validates_content_must_be_string(): void
    {
        $blog = Blog::factory()->create();

        $response = $this->putJson("/api/blogs/{$blog->id}", [
            'title' => 'Title',
            'content' => 123,
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['content']);
    }

    public function test_update_returns_404_for_nonexistent_blog(): void
    {
        $response = $this->putJson('/api/blogs/999', [
            'title' => 'Title',
            'content' => 'Content',
        ]);

        $response->assertNotFound();
    }
}
