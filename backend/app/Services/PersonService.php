<?php

namespace App\Services;

use App\Models\Person;
use App\Models\Relationship;
use Illuminate\Support\Collection;

class PersonService
{
    public function getNetwork(int $personId): array
    {
        $person = Person::findOrFail($personId);
        
        $relationships = Relationship::where('person_from_id', $personId)
            ->orWhere('person_to_id', $personId)
            ->with(['personFrom', 'personTo'])
            ->get();

        $connectedPeople = collect();
        foreach ($relationships as $rel) {
            if ($rel->person_from_id === $personId) {
                $connectedPeople->push($rel->personTo);
            } else {
                $connectedPeople->push($rel->personFrom);
            }
        }

        return [
            'person' => $person,
            'relationships' => $relationships,
            'connections' => $connectedPeople->unique('id')->values(),
        ];
    }

    public function getMutualConnections(int $personId1, int $personId2): Collection
    {
        $person1Connections = $this->getConnectionIds($personId1);
        $person2Connections = $this->getConnectionIds($personId2);

        $mutualIds = $person1Connections->intersect($person2Connections);

        return Person::whereIn('id', $mutualIds)->get();
    }

    public function getConnectionIds(int $personId): Collection
    {
        $rels = Relationship::where('person_from_id', $personId)
            ->orWhere('person_to_id', $personId)
            ->get();

        $ids = collect();
        foreach ($rels as $rel) {
            if ($rel->person_from_id === $personId) {
                $ids->push($rel->person_to_id);
            } else {
                $ids->push($rel->person_from_id);
            }
        }

        return $ids->unique();
    }

    public function getConnectionStrength(int $personId1, int $personId2): ?int
    {
        $rel = Relationship::where(function ($q) use ($personId1, $personId2) {
            $q->where('person_from_id', $personId1)
              ->where('person_to_id', $personId2);
        })->orWhere(function ($q) use ($personId1, $personId2) {
            $q->where('person_from_id', $personId2)
              ->where('person_to_id', $personId1);
        })->first();

        return $rel?->strength;
    }

    public function getStats(): array
    {
        $totalPeople = Person::count();
        $totalRelationships = Relationship::count();
        $favorites = Person::where('is_favorite', true)->count();
        $withBirthdays = Person::whereNotNull('birthday')->count();

        $categories = Person::all()
            ->pluck('categories')
            ->flatten()
            ->filter()
            ->countBy()
            ->sortDesc()
            ->take(10)
            ->toArray();

        return [
            'total_people' => $totalPeople,
            'total_relationships' => $totalRelationships,
            'favorites' => $favorites,
            'with_birthdays' => $withBirthdays,
            'top_categories' => $categories,
            'avg_connections' => $totalPeople > 0
                ? round($totalRelationships * 2 / $totalPeople, 1)
                : 0,
        ];
    }
}
