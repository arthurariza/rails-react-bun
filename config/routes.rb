Rails.application.routes.draw do
  root "static#home"
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      resources :posts
    end
  end

  get "*path", to: "static#home", via: :all
end
