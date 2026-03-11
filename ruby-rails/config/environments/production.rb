Rails.application.configure do
  config.cache_classes = true
  config.eager_load = true
  config.log_level = :info
  config.log_tags = [ :request_id ]
  config.force_ssl = false
  config.active_support.report_deprecations = false
end
