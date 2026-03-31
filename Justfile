default:
    @just --list

# Run the standard ESPHome configuration
run:
    uv run esphome run my_esp32c3.yaml --device actron-air.local

# Run the tuning ESPHome configuration
tuning:
    uv run esphome run tuning_esp32c3.yaml --device actron-air.local

# Build/Compile the standard project
build:
    uv run esphome compile my_esp32c3.yaml

# View device logs
logs:
    uv run esphome logs my_esp32c3.yaml --device actron-air.local
