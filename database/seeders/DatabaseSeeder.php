<?php

namespace Database\Seeders;

use App\Models\PortfolioContent;
use App\Models\PortfolioMedia;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Seed Admin User
        User::updateOrCreate(
            ['email' => 'vincentanthony.delacruz8@gmail.com'],
            [
                'name' => 'Vincent Anthony P. Dela Cruz',
                'password' => Hash::make('bintoy1119'),
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        // 1b. Seed directly from exported local portfolio snapshot when available
        $snapshotPath = database_path('seeders/portfolio_snapshot.json');
        $forceSnapshot = filter_var(env('FORCE_SNAPSHOT_SEED', false), FILTER_VALIDATE_BOOLEAN);
        if (file_exists($snapshotPath) && ($forceSnapshot || PortfolioContent::count() === 0)) {
            $records = json_decode(file_get_contents($snapshotPath), true);
            if (is_array($records) && count($records) > 0) {
                Storage::disk('public')->makeDirectory('media');

                DB::transaction(function () use ($records) {
                    DB::table('portfolio_media')->delete();
                    DB::table('portfolio_contents')->delete();

                    foreach ($records as $item) {
                        $content = PortfolioContent::create([
                            'section' => $item['section'],
                            'title' => $item['title'],
                            'subtitle' => $item['subtitle'] ?? null,
                            'academic_year' => $item['academic_year'] ?? null,
                            'location' => $item['location'] ?? null,
                            'category' => $item['category'] ?? null,
                            'description' => $item['description'] ?? null,
                            'highlights' => $item['highlights'] ?? [],
                            'is_published' => (bool) ($item['is_published'] ?? true),
                            'sort_order' => (int) ($item['sort_order'] ?? 0),
                        ]);

                        foreach (($item['media'] ?? []) as $idx => $m) {
                            $srcRel = $m['source_image'] ?? $m['file_name'] ?? null;
                            $sourceFullPath = $srcRel ? base_path('image/' . ltrim($srcRel, '/')) : null;
                            $destPath = $m['file_path'] ?? ('media/' . basename((string) $srcRel));

                            if ($sourceFullPath && file_exists($sourceFullPath)) {
                                Storage::disk('public')->put($destPath, file_get_contents($sourceFullPath));
                            }

                            PortfolioMedia::create([
                                'portfolio_content_id' => $content->id,
                                'file_name' => $m['file_name'] ?? basename($destPath),
                                'file_path' => $destPath,
                                'media_type' => $m['media_type'] ?? 'image',
                                'mime_type' => $m['mime_type'] ?? 'image/jpeg',
                                'file_size' => (int) ($m['file_size'] ?? ($sourceFullPath && file_exists($sourceFullPath) ? filesize($sourceFullPath) : 0)),
                                'caption' => $m['caption'] ?? null,
                                'is_primary' => (bool) ($m['is_primary'] ?? false),
                                'sort_order' => (int) ($m['sort_order'] ?? ($idx + 1)),
                            ]);
                        }
                    }
                });

                return;
            }
        }

        // Helper to copy local image from image/ directory into storage/app/public/media/
        $copyMedia = function ($contentId, $srcFilename, $caption, $isPrimary = false, $sortOrder = 0) {
            $sourcePath = base_path('image/' . $srcFilename);
            if (!file_exists($sourcePath)) {
                return null;
            }

            $extension = pathinfo($sourcePath, PATHINFO_EXTENSION);
            $newFilename = Str::slug(pathinfo($srcFilename, PATHINFO_FILENAME)) . '-' . Str::random(6) . '.' . $extension;
            $storageRelativePath = 'media/' . $newFilename;

            // Ensure media directory exists
            Storage::disk('public')->makeDirectory('media');
            Storage::disk('public')->put($storageRelativePath, file_get_contents($sourcePath));

            $mimeType = match (strtolower($extension)) {
                'jpg', 'jpeg' => 'image/jpeg',
                'png' => 'image/png',
                'webp' => 'image/webp',
                'mp4' => 'video/mp4',
                'webm' => 'video/webm',
                default => 'application/octet-stream',
            };

            return PortfolioMedia::create([
                'portfolio_content_id' => $contentId,
                'file_name' => $srcFilename,
                'file_path' => $storageRelativePath,
                'media_type' => in_array(strtolower($extension), ['mp4', 'webm']) ? 'video' : 'image',
                'mime_type' => $mimeType,
                'file_size' => filesize($sourcePath),
                'caption' => $caption,
                'is_primary' => $isPrimary,
                'sort_order' => $sortOrder,
            ]);
        };

        // 2. Seed Initial Education Records (College, Awards, High School, Elementary)
        if (PortfolioContent::education()->count() === 0) {
            $edu = PortfolioContent::create([
                'section' => 'education',
                'title' => 'Bachelor of Science in Information Technology',
                'subtitle' => 'Davao Del Sur State College (DSSC)',
                'academic_year' => '2024 — PRESENT',
                'location' => 'Digos City, Davao del Sur',
                'category' => 'COLLEGE',
                'description' => 'Currently pursuing my 3rd year in BSIT. Focused on core software engineering principles, data structures & algorithms, database systems, object-oriented programming, and distributed systems.',
                'highlights' => [
                    'OOP in Java',
                    'Database Systems (MySQL)',
                    'Web Development',
                    'Networking & Security',
                    'Systems Analysis & Design',
                ],
                'is_published' => true,
                'sort_order' => 1,
            ]);

            $copyMedia($edu->id, 'dssc-logo.png', 'Davao Del Sur State College Emblem', true, 1);

            PortfolioContent::create([
                'section' => 'education',
                'title' => "Dean's Lister & Academic Honors",
                'subtitle' => 'Institute of Computing, Davao Del Sur State College',
                'academic_year' => '2024 — 2025',
                'location' => 'DSSC Main Campus',
                'category' => 'AWARDS',
                'description' => 'Recognized for academic diligence and high scholastic achievement in the Information Technology program. Consistently earned high marks across programming and systems development curricula.',
                'highlights' => [
                    "Dean's Honor Roll",
                    'Top Academic Ranking in Core Programming',
                    'Certificate of Academic Merit',
                    'Excellence in Software Development Coursework',
                ],
                'is_published' => true,
                'sort_order' => 2,
            ]);

            $shs = PortfolioContent::create([
                'section' => 'education',
                'title' => 'Senior High School — General Academic Strand (GAS)',
                'subtitle' => 'Ruparan National High School',
                'academic_year' => '2022 — 2024',
                'location' => 'Digos City, Davao del Sur',
                'category' => 'HIGH_SCHOOL',
                'description' => 'Graduated under the Academic Track — General Academic Strand (GAS). Developed a multidisciplinary foundation across humanities, social sciences, practical research, analytical reasoning, and core academic communication.',
                'highlights' => [
                    'General Academic Strand (GAS)',
                    'Practical Research & Academic Writing',
                    'Humanities & Social Sciences',
                    'Analytical & Critical Thinking',
                ],
                'is_published' => true,
                'sort_order' => 3,
            ]);

            $copyMedia($shs->id, 'shs-ruparan-logo.jpg', 'Ruparan National High School Official Seal', true, 1);

            $elem = PortfolioContent::create([
                'section' => 'education',
                'title' => 'Elementary Education Graduate',
                'subtitle' => 'Arcaflor Maniapao Elementary School',
                'academic_year' => '2012 — 2018',
                'location' => 'Digos City, Davao del Sur',
                'category' => 'ELEMENTARY',
                'description' => 'Completed primary education with strong academic foundation, active participation in school clubs, scouting, and student fellowship activities.',
                'highlights' => [
                    'Elementary Diploma',
                    'Leadership & Diligence Recognition',
                    'Active Boy Scout Fellowship',
                    'Science & Math Academic Competitions',
                ],
                'is_published' => true,
                'sort_order' => 4,
            ]);

            $copyMedia($elem->id, 'elem-arcaflor-maniapao-logo.jpg', 'Arcaflor Maniapao Elementary School Official Seal', true, 1);
        }

        // 3. Seed Initial Extracurricular Records
        if (PortfolioContent::extracurricular()->count() === 0) {
            $activities = [
                [
                    'title' => 'Mt. Apo Summit Trek',
                    'subtitle' => 'Reaching the highest peak in the Philippines at 2,720 MASL',
                    'academic_year' => 'March 2025',
                    'location' => 'Mt. Apo, Davao del Sur / Cotabato',
                    'category' => 'MOUNTAINEERING',
                    'description' => 'A challenging 3-day high-altitude mountaineering expedition scaling Mt. Apo (2,720 MASL). Navigated technical boulders, dense mossy rain forest, and sulfur vents, passing through Camp Gudi-Gudi and Lake Venado before reaching White Sand Peak for a panoramic sea of clouds sunrise.',
                    'highlights' => ['Peak Elevation: 2,720 MASL', 'Route: Camp Gudi-Gudi & Lake Venado', 'White Sand Peak Sunrise', 'High-altitude resilience & team navigation'],
                    'media' => [
                        ['extra-mtapo-whitesand.jpg', 'Trek team standing at Mt. Apo White Sand Peak with summit banner', true],
                        ['extra-mtapo-lake-venado.jpg', 'Camping tents set up beside the tranquil waters of Lake Venado', false],
                        ['extra-mtapo-camp-gudigudi.jpg', 'Resting at Camp Gudi-Gudi campsite during the ascent', false],
                        ['extra-mtapo-peak.png', 'Standing on the rocky peak marker overlooking surrounding mountains', false],
                        ['extra-mtapo-ridge.png', 'Navigating the steep knife-edge ridge trail toward the summit', false],
                        ['extra-sea-of-clouds.png', 'Breathtaking golden morning sea of clouds above the mountain range', false],
                    ],
                ],
                [
                    'title' => 'Outdoor Adventure & High-Altitude Flight',
                    'subtitle' => 'Overcoming fear through high-altitude zipline and canyon swing',
                    'academic_year' => 'August 2025',
                    'location' => 'Eden Nature Park & Kapatagan Canyon',
                    'category' => 'OUTDOOR',
                    'description' => 'Stepping outside my comfort zone to experience extreme aerial adventure challenges, including a high-speed canopy zipline flight and a tandem canyon giant swing high above lush forest valleys and natural waterfalls.',
                    'highlights' => ['High-Speed Solo Canopy Zipline', 'Tandem Canyon Giant Swing', 'Natural Mountain Waterfall Trek', 'Building personal courage & trust'],
                    'media' => [
                        ['extra-zipline-solo.jpg', 'Solo high-speed zipline flight suspended across the mountain valley', true],
                        ['extra-zipline-tandem.jpg', 'Tandem zipline experience gliding above the lush pine tree canopy', false],
                        ['extra-waterfalls-front.jpg', 'Cooling down in front of a majestic cascade of mountain waterfall', false],
                        ['extra-waterfalls-ledge.jpg', 'Standing on a mossy rocky ledge near the raging mountain falls', false],
                    ],
                ],
                [
                    'title' => 'Ministry of Altar Servers',
                    'subtitle' => 'Liturgical brotherhood, reverent worship, and youth leadership',
                    'academic_year' => '2022 — PRESENT',
                    'location' => 'Our Lady of Fatima Parish, Digos City',
                    'category' => 'LITURGICAL',
                    'description' => 'Dedicated service at the altar assisting the parish priest during Holy Mass, solemn feasts, and sacraments. Active participation in parish ministry has strengthened spiritual discipline, humility, and leadership within the youth community.',
                    'highlights' => ['Altar Service & Liturgical Assistance', 'Brotherhood in Black Cassock and White Surplice', 'Leadership in Youth Liturgical Activities', 'Active Ministry Mentorship'],
                    'media' => [
                        ['extra-altar-servers-cassocks.png', 'Full body portrait with fellow altar servers in black cassocks and surplice', true],
                        ['extra-altar-servers-priest.png', 'Altar servers posing reverently alongside the parish priest at the sanctuary', false],
                        ['extra-altar-servers-lanterns.jpg', 'Holding brass liturgical lanterns during an evening procession', false],
                    ],
                ],
                [
                    'title' => 'Parish League Basketball Champions',
                    'subtitle' => 'Tournament victory representing youth ministry with determination',
                    'academic_year' => 'November 2025',
                    'location' => 'Parish Youth Gymnasium, Digos City',
                    'category' => 'SPORTS',
                    'description' => 'Crowned champions in the parish inter-ministry basketball tournament through teamwork, communication, and discipline under pressure. The victory stands as a testament to camaraderie on and off the court.',
                    'highlights' => ['Tournament Champions Trophy', 'Team Strategy & Fast-Break Execution', 'Inter-Ministry Sportsmanship', 'Resilience under competitive pressure'],
                    'media' => [
                        ['extra-basketball-champions.jpg', 'Championship team raising the trophy wearing customized jerseys', true],
                        ['extra-basketball-team.jpg', 'Team huddle and fellowship photo on the basketball court after the final game', false],
                    ],
                ],
                [
                    'title' => 'Community & Youth Outreach',
                    'subtitle' => 'Holiday parol craftsmanship, gift giving, and acoustic fellowship',
                    'academic_year' => 'December 2025',
                    'location' => 'Davao del Sur Coastal Communities',
                    'category' => 'COMMUNITY',
                    'description' => 'Active involvement in community outreach programs including crafting handcrafted Christmas lanterns (parol) with bamboo, distributing gifts to children, and organizing sunset beach acoustic gatherings for youth connection.',
                    'highlights' => ['Handcrafted Christmas Parol Making', 'Children Gift-Giving Outreach Program', 'Sunset Beach Acoustic Fellowship', 'Community Engagement & Service'],
                    'media' => [
                        ['extra-community-outreach.jpg', 'Gathered around handcrafted bamboo and crepe paper Christmas lanterns', true],
                        ['extra-beach-fellowship.jpg', 'Fellowship photo during a sunset beach acoustic gathering with youth friends', false],
                    ],
                ],
                [
                    'title' => 'Gamefarm Animal Care & Agriculture',
                    'subtitle' => 'Hands-on farm management, animal welfare, and discipline',
                    'academic_year' => '2023 — PRESENT',
                    'location' => 'Family Gamefarm & Agricultural Lot, Davao del Sur',
                    'category' => 'AGRICULTURE',
                    'description' => 'Managing daily feeding, conditioning, vaccination, and clean shelter maintenance for gamefowl and farm animals. Cultivated a strong work ethic, meticulous attention to detail, and deep respect for agricultural stewardship.',
                    'highlights' => ['Daily Feeding & Nutrition Regimen', 'Biosecurity & Vaccination Protocols', 'Conditioning & Animal Health Care', 'Agricultural Operations Management'],
                    'media' => [
                        ['extra-gamefarm-care.jpg', 'Caring for and inspecting a healthy gamefowl in the farm yard', true],
                    ],
                ],
            ];

            foreach ($activities as $idx => $actData) {
                $content = PortfolioContent::create([
                    'section' => 'extracurricular',
                    'title' => $actData['title'],
                    'subtitle' => $actData['subtitle'],
                    'academic_year' => $actData['academic_year'],
                    'location' => $actData['location'],
                    'category' => $actData['category'],
                    'description' => $actData['description'],
                    'highlights' => $actData['highlights'],
                    'is_published' => true,
                    'sort_order' => $idx + 1,
                ]);

                foreach ($actData['media'] as $mediaIdx => $item) {
                    $copyMedia($content->id, $item[0], $item[1], $item[2], $mediaIdx + 1);
                }
            }
        }

        // 4. Seed Initial Campus Life Records
        if (PortfolioContent::campusLife()->count() === 0) {
            $campusActivities = [
                [
                    'title' => 'Collaborative Coding',
                    'subtitle' => 'Brainstorming software logic, peer programming, and bug hunting',
                    'academic_year' => '2024 — PRESENT',
                    'location' => 'DSSC IT Computer Laboratory & Campus Grounds',
                    'category' => 'COLLABORATIVE CODING',
                    'description' => 'Collaborating with fellow IT students to brainstorm solutions, share technical knowledge, and solve programming problems as a team. Exploring clean architecture, algorithm efficiency, and collaborative git workflows.',
                    'highlights' => ['Peer Programming & Pair Debugging', 'Algorithm Optimization Discussions', 'Outdoor Study & Fellowship Sessions', 'Hands-on IDE Development'],
                    'media' => [
                        ['campus-collaborative-coding-1.jpg', 'Team coding and brainstorming session outdoors on campus grounds', true],
                        ['campus-collaborative-coding-2.jpg', 'Student fellowship and interactive programming discussion', false],
                        ['campus-collaborative-coding-3.jpg', 'Hands-on code execution and logic testing inside the IDE', false],
                    ],
                ],
                [
                    'title' => 'System Defense Presentation',
                    'subtitle' => 'Presenting software architecture and answering faculty panel inquiries',
                    'academic_year' => '2025',
                    'location' => 'DSSC IT Defense Hall',
                    'category' => 'SYSTEM DEFENSE',
                    'description' => 'Presenting and defending technical projects, demonstrating system workflows, and answering technical questions from instructors and panelists. Explaining backend security, relational schemas, and responsive UI components.',
                    'highlights' => ['BotoWars Real-Time System Demo', 'Admin Panel Architecture Defense', 'Addressing Faculty Panelist Feedback', 'Demonstrating Database Schema Integrity'],
                    'media' => [
                        ['campus-system-defense-2.jpg', 'Live demonstration of the BotoWars gaming & polling system workflow', true],
                        ['campus-system-defense-1.png', 'Technical walkthrough of the administrative dashboard and role authorization', false],
                    ],
                ],
                [
                    'title' => 'System Paper Works',
                    'subtitle' => 'Formulating architecture diagrams, user manuals, and technical reports',
                    'academic_year' => '2025',
                    'location' => 'DSSC IT Department',
                    'category' => 'SYSTEM DOCUMENTATION',
                    'description' => 'Preparing comprehensive system documentation, architecture diagrams, user manuals, and technical reports for software projects. Synthesizing capstone documentation and thesis manuscripts with rigor and precision.',
                    'highlights' => ['AyudaChain Capstone Title & Abstract Formulation', 'UML Class & ERD Relational Diagrams', 'Printed and Hardbound Thesis Manuscripts', 'Technical Standards & IEEE Documentation'],
                    'media' => [
                        ['campus-paper-works-2.jpg', 'Drafting comprehensive technical documentation and system diagrams on laptop', true],
                        ['campus-paper-works-1.png', 'AyudaChain capstone manuscript official title page and abstract', false],
                        ['campus-paper-works-3.jpg', 'Bound technical manuscripts ready for faculty evaluation on table', false],
                        ['campus-paper-works-4.jpg', 'Complete set of printed and hardbound project documentation copies', false],
                    ],
                ],
            ];

            foreach ($campusActivities as $idx => $actData) {
                $content = PortfolioContent::create([
                    'section' => 'campus_life',
                    'title' => $actData['title'],
                    'subtitle' => $actData['subtitle'],
                    'academic_year' => $actData['academic_year'],
                    'location' => $actData['location'],
                    'category' => $actData['category'],
                    'description' => $actData['description'],
                    'highlights' => $actData['highlights'],
                    'is_published' => true,
                    'sort_order' => $idx + 1,
                ]);

                foreach ($actData['media'] as $mediaIdx => $item) {
                    $copyMedia($content->id, $item[0], $item[1], $item[2], $mediaIdx + 1);
                }
            }
        }
    }
}

