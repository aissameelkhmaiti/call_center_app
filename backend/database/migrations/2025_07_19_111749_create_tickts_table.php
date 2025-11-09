<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();

            $table->string('title');
            $table->text('description')->nullable();

            $table->enum('priority', ['basse', 'normale', 'haute', 'critique'])->default('normale');
            $table->enum('status', ['ouvert', 'en cours', 'résolu', 'fermé'])->default('ouvert');

            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // Créateur (agent)
            $table->foreignId('assigned_to')->nullable()->constrained('users')->onDelete('set null'); // Agent assigné

            $table->foreignId('call_id')->nullable()->constrained('calls')->onDelete('set null');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('tickets');
    }
};
