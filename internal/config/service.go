package config

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"

	"github.com/pelletier/go-toml/v2"
	"github.com/spf13/viper"
)

type Service struct {
	path string
}

func NewService(path string) *Service {
	return &Service{
		path: path,
	}
}

func MustDefaultManagedConfigPath() string {
	path, err := DefaultManagedConfigPath()
	if err != nil {
		panic(err)
	}
	return path
}

func DefaultManagedConfigPath() (string, error) {
	home, err := os.UserHomeDir()
	if err != nil {
		return "", fmt.Errorf("resolve home dir: %w", err)
	}
	return filepath.Join(home, ".codex", "managed_config.toml"), nil
}

func (s *Service) Path() string {
	return s.path
}

func (s *Service) LoadValues() (map[string]bool, bool, error) {
	settings, exists, err := s.readSettings()
	if err != nil {
		return nil, false, err
	}
	featuresMap := extractFeatureValues(settings["features"])
	return featuresMap, exists, nil
}

func (s *Service) SaveValues(values map[string]bool) (string, error) {
	settings, exists, err := s.readSettings()
	if err != nil {
		return "", err
	}

	featureSettings := map[string]any{}
	for key, value := range normalizeMap(settings["features"]) {
		featureSettings[key] = value
	}
	for key, value := range values {
		if value {
			featureSettings[key] = true
		} else {
			delete(featureSettings, key)
		}
	}
	if len(featureSettings) == 0 {
		delete(settings, "features")
	} else {
		settings["features"] = featureSettings
	}

	if err := os.MkdirAll(filepath.Dir(s.path), 0o755); err != nil {
		return "", fmt.Errorf("create config directory: %w", err)
	}

	backupPath := ""
	if exists {
		backupPath, err = s.createBackup()
		if err != nil {
			return "", err
		}
	}

	encoded, err := toml.Marshal(settings)
	if err != nil {
		return "", fmt.Errorf("marshal toml: %w", err)
	}
	if err := os.WriteFile(s.path, encoded, 0o644); err != nil {
		return "", fmt.Errorf("write managed config: %w", err)
	}
	return backupPath, nil
}

func (s *Service) createBackup() (string, error) {
	backupPath := filepath.Join(filepath.Dir(s.path), "managed_config.toml.original.bak")
	if _, err := os.Stat(backupPath); err == nil {
		return "", nil
	} else if !os.IsNotExist(err) {
		return "", fmt.Errorf("stat original backup: %w", err)
	}

	data, err := os.ReadFile(s.path)
	if err != nil {
		return "", fmt.Errorf("read existing config for backup: %w", err)
	}
	if err := os.WriteFile(backupPath, data, 0o644); err != nil {
		return "", fmt.Errorf("write backup: %w", err)
	}
	return backupPath, nil
}

func (s *Service) readSettings() (map[string]any, bool, error) {
	v := viper.New()
	v.SetConfigFile(s.path)
	v.SetConfigType("toml")
	err := v.ReadInConfig()
	if err != nil {
		var notFound viper.ConfigFileNotFoundError
		if errors.As(err, &notFound) || os.IsNotExist(err) {
			return map[string]any{}, false, nil
		}
		return nil, false, fmt.Errorf("read managed config: %w", err)
	}
	return v.AllSettings(), true, nil
}

func extractFeatureValues(raw any) map[string]bool {
	result := map[string]bool{}
	for key, value := range normalizeMap(raw) {
		switch typed := value.(type) {
		case bool:
			result[key] = typed
		}
	}
	return result
}

func normalizeMap(raw any) map[string]any {
	switch typed := raw.(type) {
	case map[string]any:
		return typed
	default:
		return map[string]any{}
	}
}
