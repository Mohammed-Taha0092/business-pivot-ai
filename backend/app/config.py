from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Business Pivot AI API"
    api_prefix: str = "/api"
    frontend_url: str = "http://localhost:5173"
    gemini_api_key: str = ""
    data_path: str = "data/business_data.csv"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
