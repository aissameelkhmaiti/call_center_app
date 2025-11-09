<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Repositories\Interfaces\UserRepositoryInterface;
use App\Repositories\UserRepository;
use App\Repositories\Interfaces\CallRepositoryInterface;
use App\Repositories\CallRepository;
use App\Repositories\Interfaces\TicketRepositoryInterface;
use App\Repositories\TicketRepository;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
       public function register(): void
{
   $this->app->bind(UserRepositoryInterface::class, UserRepository::class);
   $this->app->bind(CallRepositoryInterface::class, CallRepository::class);
   $this->app->bind(TicketRepositoryInterface::class, TicketRepository::class);
}

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        //
    }
}
