Rails.application.routes.draw do
  get '/health', to: proc { [200, {'Content-Type' => 'application/json'}, ['{"status":"ok"}']] }
  resources :items, only: [:index, :show, :create, :update, :destroy]
end
