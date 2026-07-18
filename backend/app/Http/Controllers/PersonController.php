<?php

namespace App\Http\Controllers;

use App\Models\Person;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PersonController extends Controller
{
    public function index()
    {
        return Person::all();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'nickname' => 'nullable|string|max:255',
            'gender' => 'nullable|string|max:50',
            'birthday' => 'nullable|date',
            'profile_picture' => 'nullable|string',
            'phone' => 'nullable|string|max:50',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:255',
            'website' => 'nullable|string|max:255',
            'categories' => 'nullable|array',
            'tags' => 'nullable|array',
            'is_favorite' => 'boolean',
            'relationship_strength' => 'integer|min:1|max:5',
            'relationship_type' => 'nullable|string|max:100',
            'notes' => 'nullable|array',
            'custom_fields' => 'nullable|array',
        ]);

        $validated['uuid'] = (string) Str::uuid();

        return Person::create($validated);
    }

    public function show(Person $person)
    {
        return $person->load('relationshipsFrom', 'relationshipsTo');
    }

    public function update(Request $request, Person $person)
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'nickname' => 'nullable|string|max:255',
            'gender' => 'nullable|string|max:50',
            'birthday' => 'nullable|date',
            'profile_picture' => 'nullable|string',
            'phone' => 'nullable|string|max:50',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:255',
            'website' => 'nullable|string|max:255',
            'categories' => 'nullable|array',
            'tags' => 'nullable|array',
            'is_favorite' => 'boolean',
            'relationship_strength' => 'integer|min:1|max:5',
            'relationship_type' => 'nullable|string|max:100',
            'notes' => 'nullable|array',
            'custom_fields' => 'nullable|array',
        ]);

        $person->update($validated);
        return $person;
    }

    public function destroy(Person $person)
    {
        $person->relationshipsFrom()->delete();
        $person->relationshipsTo()->delete();
        $person->delete();
        return response()->noContent();
    }

    public function search(Request $request)
    {
        $query = $request->get('q', '');
        return Person::where('name', 'like', "%{$query}%")
            ->orWhere('nickname', 'like', "%{$query}%")
            ->orWhere('email', 'like', "%{$query}%")
            ->orWhere('phone', 'like', "%{$query}%")
            ->get();
    }

    public function favorites()
    {
        return Person::where('is_favorite', true)->get();
    }

    public function birthdays()
    {
        return Person::whereNotNull('birthday')
            ->orderByRaw("strftime('%m-%d', birthday)")
            ->get();
    }
}
