<?php
namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Journal;
use App\Models\Store;
use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            'manage brands',
            'manage stores',
            'manage users',
            'view stores',
            'export store data',
        ];

        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission]);
        }

        $adminRole = Role::create(['name' => 'admin']);
        $adminRole->givePermissionTo(['manage brands', 'manage stores', 'manage users']);

        $ownerRole = Role::create(['name' => 'owner']);
        $ownerRole->givePermissionTo(['view stores', 'export store data']);

        $brands = [
            ['name' => 'Taco Bell', 'slug' => 'taco-bell', 'color' => '#d36a14'],
            ['name' => 'KFC',       'slug' => 'kfc',       'color' => '#08f400'],
            ['name' => 'Pizza Hut', 'slug' => 'pizza-hut', 'color' => '#245aee'],
        ];

        foreach ($brands as $brandData) {
            Brand::create($brandData);
        }

        $admin = User::factory()->create([
            'name' => 'Yum Admin',
            'email' => 'admin@yumbrands.com',
            'password' => bcrypt('password'),
        ]);
        $admin->assignRole($adminRole);

        $owner1 = User::factory()->create([
            'name' => 'John Owner',
            'email' => 'owner@demo.com',
            'password' => bcrypt('password'),
        ]);
        $owner1->assignRole($ownerRole);

        $owner2 = User::factory()->create([
            'name' => 'Jane Owner',
            'email' => 'jane@demo.com',
            'password' => bcrypt('password'),
        ]);
        $owner2->assignRole($ownerRole);

        $tacoBell = Brand::where('slug', 'taco-bell')->first();
        $pizzaHut = Brand::where('slug', 'pizza-hut')->first();
        $kfc      = Brand::where('slug', 'kfc')->first();

        $owner1Stores = collect();
        Store::factory(2)->create(['brand_id' => $tacoBell->id])
            ->each(fn($s) => $owner1Stores->push($s));
        Store::factory(3)->create(['brand_id' => $pizzaHut->id])
            ->each(fn($s) => $owner1Stores->push($s));
        $owner1->stores()->attach($owner1Stores->pluck('id'));

        $owner2Stores = Store::factory(2)->create(['brand_id' => $kfc->id]);
        $owner2->stores()->attach($owner2Stores->pluck('id'));

        $allStores  = Store::all();
        $startDate  = now()->subDays(364)->startOfDay();

        foreach ($allStores as $store) {
            for ($i = 0; $i < 365; $i++) {
                $date = $startDate->copy()->addDays($i);
                $revenue = rand(3000, 15000);
                $foodCost = (int)($revenue * (rand(28, 35) / 100));
                $laborCost = (int)($revenue * (rand(25, 32) / 100));
                $profit = $revenue - $foodCost - $laborCost;

                Journal::create([
                    'store_id' => $store->id,
                    'date' => $date->toDateString(),
                    'revenue' => $revenue,
                    'food_cost' => $foodCost,
                    'labor_cost' => $laborCost,
                    'profit' => $profit,
                ]);
            }
        }
    }
}