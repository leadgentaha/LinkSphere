<?php

namespace App\Http\Controllers;

use App\Models\Relationship;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class RelationshipController extends Controller
{
    public function index()
    {
        return Relationship::with(['personFrom', 'personTo'])->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'person_from_id' => 'required|exists:people,id',
            'person_to_id' => 'required|exists:people,id|different:person_from_id',
            'type' => 'required|string|max:100',
            'strength' => 'integer|min:1|max:5',
            'notes' => 'nullable|string',
        ]);

        $validated['uuid'] = (string) Str::uuid();

        return Relationship::create($validated);
    }

    public function show(Relationship $relationship)
    {
        return $relationship->load(['personFrom', 'personTo']);
    }

    public function update(Request $request, Relationship $relationship)
    {
        $validated = $request->validate([
            'type' => 'string|max:100',
            'strength' => 'integer|min:1|max:5',
            'notes' => 'nullable|string',
        ]);

        $relationship->update($validated);
        return $relationship;
    }

    public function destroy(Relationship $relationship)
    {
        $relationship->delete();
        return response()->noContent();
    }

    public function forPerson($personId)
    {
        return Relationship::where('person_from_id', $personId)
            ->orWhere('person_to_id', $personId)
            ->with(['personFrom', 'personTo'])
            ->get();
    }
}
