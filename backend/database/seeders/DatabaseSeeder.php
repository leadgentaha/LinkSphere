<?php

namespace Database\Seeders;

use App\Models\Person;
use App\Models\Relationship;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create sample people
        $people = [
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'Sarah Johnson',
                'nickname' => 'SJ',
                'gender' => 'female',
                'birthday' => '1990-03-15',
                'phone' => '+1 (555) 123-4567',
                'email' => 'sarah.johnson@email.com',
                'city' => 'New York',
                'categories' => ['Friends', 'College'],
                'tags' => ['tech', 'design'],
                'is_favorite' => true,
                'relationship_strength' => 5,
                'relationship_type' => 'Best Friend',
                'notes' => [
                    ['id' => Str::uuid(), 'content' => 'Met at Stanford design hackathon 2015', 'createdAt' => '2024-01-15'],
                    ['id' => Str::uuid(), 'content' => 'Loves hiking and photography', 'createdAt' => '2024-02-20'],
                ],
            ],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'Michael Chen',
                'nickname' => 'Mike',
                'gender' => 'male',
                'birthday' => '1988-07-22',
                'phone' => '+1 (555) 234-5678',
                'email' => 'michael.chen@email.com',
                'city' => 'San Francisco',
                'categories' => ['Business', 'Clients'],
                'tags' => ['startup', 'ai'],
                'is_favorite' => true,
                'relationship_strength' => 4,
                'relationship_type' => 'Business Partner',
                'custom_fields' => [
                    ['key' => 'Company', 'value' => 'TechVentures Inc.'],
                    ['key' => 'Position', 'value' => 'CEO'],
                ],
            ],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'Emily Rodriguez',
                'nickname' => 'Em',
                'gender' => 'female',
                'birthday' => '1992-11-08',
                'phone' => '+1 (555) 345-6789',
                'email' => 'emily.r@email.com',
                'city' => 'Los Angeles',
                'categories' => ['Family'],
                'tags' => ['cousin', 'art'],
                'is_favorite' => true,
                'relationship_strength' => 5,
                'relationship_type' => 'Family',
            ],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'David Kim',
                'nickname' => 'DK',
                'gender' => 'male',
                'birthday' => '1985-05-30',
                'phone' => '+1 (555) 456-7890',
                'email' => 'david.kim@email.com',
                'city' => 'Seattle',
                'categories' => ['Friends', 'Gaming'],
                'tags' => ['gaming', 'tech'],
                'is_favorite' => false,
                'relationship_strength' => 3,
                'relationship_type' => 'Friend',
            ],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'Lisa Thompson',
                'nickname' => 'Lis',
                'gender' => 'female',
                'birthday' => '1991-09-14',
                'phone' => '+1 (555) 567-8901',
                'email' => 'lisa.t@email.com',
                'city' => 'Chicago',
                'categories' => ['Business', 'Community'],
                'tags' => ['volunteer', 'education'],
                'is_favorite' => false,
                'relationship_strength' => 3,
                'relationship_type' => 'Community',
            ],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'James Wilson',
                'nickname' => 'Jay',
                'gender' => 'male',
                'birthday' => '1987-12-25',
                'phone' => '+1 (555) 678-9012',
                'email' => 'james.w@email.com',
                'city' => 'Boston',
                'categories' => ['Friends', 'School'],
                'tags' => ['sports', 'music'],
                'is_favorite' => true,
                'relationship_strength' => 4,
                'relationship_type' => 'School Friend',
            ],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'Anna Martinez',
                'nickname' => 'Annie',
                'gender' => 'female',
                'birthday' => '1993-04-18',
                'phone' => '+1 (555) 789-0123',
                'email' => 'anna.m@email.com',
                'city' => 'Miami',
                'categories' => ['Friends', 'Online'],
                'tags' => ['travel', 'food'],
                'is_favorite' => false,
                'relationship_strength' => 2,
                'relationship_type' => 'Friend',
            ],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'Robert Taylor',
                'nickname' => 'Rob',
                'gender' => 'male',
                'birthday' => '1986-08-03',
                'phone' => '+1 (555) 890-1234',
                'email' => 'robert.t@email.com',
                'city' => 'Denver',
                'categories' => ['Business', 'Employees'],
                'tags' => ['engineering', 'leadership'],
                'is_favorite' => false,
                'relationship_strength' => 3,
                'relationship_type' => 'Employee',
                'custom_fields' => [
                    ['key' => 'Department', 'value' => 'Engineering'],
                    ['key' => 'Role', 'value' => 'Senior Developer'],
                ],
            ],
        ];

        foreach ($people as $personData) {
            Person::create($personData);
        }

        // Create relationships between people
        $relationships = [
            ['person_from_id' => 1, 'person_to_id' => 2, 'type' => 'Business', 'strength' => 4],
            ['person_from_id' => 1, 'person_to_id' => 3, 'type' => 'Family', 'strength' => 5],
            ['person_from_id' => 1, 'person_to_id' => 4, 'type' => 'Friend', 'strength' => 3],
            ['person_from_id' => 2, 'person_to_id' => 5, 'type' => 'Business', 'strength' => 3],
            ['person_from_id' => 2, 'person_to_id' => 8, 'type' => 'Business', 'strength' => 4],
            ['person_from_id' => 3, 'person_to_id' => 7, 'type' => 'Friend', 'strength' => 2],
            ['person_from_id' => 4, 'person_to_id' => 6, 'type' => 'Friend', 'strength' => 4],
            ['person_from_id' => 5, 'person_to_id' => 6, 'type' => 'Community', 'strength' => 3],
            ['person_from_id' => 6, 'person_to_id' => 1, 'type' => 'Friend', 'strength' => 4],
            ['person_from_id' => 7, 'person_to_id' => 3, 'type' => 'Friend', 'strength' => 2],
        ];

        foreach ($relationships as $rel) {
            Relationship::create([
                'uuid' => (string) Str::uuid(),
                'person_from_id' => $rel['person_from_id'],
                'person_to_id' => $rel['person_to_id'],
                'type' => $rel['type'],
                'strength' => $rel['strength'],
            ]);
        }
    }
}
