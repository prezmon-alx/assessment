<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class JournalFactory extends Factory
{
    public function definition(): array
    {
        $revenue = fake()->numberBetween(3000, 15000);
        $foodCost = (int)($revenue * fake()->randomFloat(2, 0.28, 0.35));
        $laborCost = (int)($revenue * fake()->randomFloat(2, 0.25, 0.32));
        $profit = $revenue - $foodCost - $laborCost;

        return [
            'date' => null,
            'revenue' => $revenue,
            'food_cost' => $foodCost,
            'labor_cost' => $laborCost,
            'profit' => $profit,
        ];
    }
}