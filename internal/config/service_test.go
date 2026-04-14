package config

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestLoadValuesMissingFile(t *testing.T) {
	service := NewService(filepath.Join(t.TempDir(), "managed_config.toml"))

	values, exists, err := service.LoadValues()
	if err != nil {
		t.Fatalf("LoadValues returned error: %v", err)
	}
	if exists {
		t.Fatalf("expected file to be missing")
	}
	if len(values) != 0 {
		t.Fatalf("expected no values, got %v", values)
	}
}

func TestSaveValuesCreatesNewFile(t *testing.T) {
	path := filepath.Join(t.TempDir(), "managed_config.toml")
	service := NewService(path)

	backupPath, err := service.SaveValues(map[string]bool{
		"plugins": false,
		"fast_mode": true,
	})
	if err != nil {
		t.Fatalf("SaveValues returned error: %v", err)
	}
	if backupPath != "" {
		t.Fatalf("expected no backup path for first write, got %q", backupPath)
	}

	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("failed to read saved file: %v", err)
	}

	content := string(data)
	if !strings.Contains(content, "[features]") {
		t.Fatalf("expected [features] section, got %s", content)
	}
	if strings.Contains(content, "plugins = ") {
		t.Fatalf("expected disabled plugins key to be removed, got %s", content)
	}
	if !strings.Contains(content, "fast_mode = true") {
		t.Fatalf("expected fast_mode value in output, got %s", content)
	}
}

func TestSaveValuesPreservesOtherSectionsAndUnknownFeatures(t *testing.T) {
	path := filepath.Join(t.TempDir(), "managed_config.toml")
	original := "" +
		"[features]\n" +
		"plugins = true\n" +
		"unknown_future_flag = true\n\n" +
		"[window]\n" +
		"always_on_top = true\n"
	if err := os.WriteFile(path, []byte(original), 0o644); err != nil {
		t.Fatalf("failed to seed file: %v", err)
	}

	service := NewService(path)
	if _, err := service.SaveValues(map[string]bool{
		"plugins": false,
		"fast_mode": false,
	}); err != nil {
		t.Fatalf("SaveValues returned error: %v", err)
	}

	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("failed to read rewritten file: %v", err)
	}
	content := string(data)
	if !strings.Contains(content, "unknown_future_flag = true") {
		t.Fatalf("expected unknown feature to be preserved, got %s", content)
	}
	if !strings.Contains(content, "[window]") || !strings.Contains(content, "always_on_top = true") {
		t.Fatalf("expected non-feature section to be preserved, got %s", content)
	}
	if strings.Contains(content, "plugins = ") {
		t.Fatalf("expected disabled plugins key to be removed, got %s", content)
	}
	if strings.Contains(content, "fast_mode = ") {
		t.Fatalf("expected disabled fast_mode key to be removed, got %s", content)
	}
}

func TestSaveValuesCreatesBackupForExistingFile(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "managed_config.toml")
	if err := os.WriteFile(path, []byte("[features]\nplugins = true\n"), 0o644); err != nil {
		t.Fatalf("failed to seed file: %v", err)
	}

	service := NewService(path)

	backupPath, err := service.SaveValues(map[string]bool{"plugins": false})
	if err != nil {
		t.Fatalf("SaveValues returned error: %v", err)
	}
	if backupPath == "" {
		t.Fatalf("expected backup path")
	}

	backupData, err := os.ReadFile(backupPath)
	if err != nil {
		t.Fatalf("failed to read backup: %v", err)
	}
	if string(backupData) != "[features]\nplugins = true\n" {
		t.Fatalf("unexpected backup contents: %s", string(backupData))
	}
}

func TestSaveValuesRemovesEmptyFeaturesSection(t *testing.T) {
	path := filepath.Join(t.TempDir(), "managed_config.toml")
	if err := os.WriteFile(path, []byte("[features]\nplugins = true\n"), 0o644); err != nil {
		t.Fatalf("failed to seed file: %v", err)
	}

	service := NewService(path)
	if _, err := service.SaveValues(map[string]bool{"plugins": false}); err != nil {
		t.Fatalf("SaveValues returned error: %v", err)
	}

	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("failed to read rewritten file: %v", err)
	}
	content := string(data)
	if strings.Contains(content, "[features]") {
		t.Fatalf("expected empty [features] section to be removed, got %s", content)
	}
	if strings.Contains(content, "plugins = ") {
		t.Fatalf("expected disabled plugins key to be removed, got %s", content)
	}
}

func TestSaveValuesKeepsOnlyOriginalBackup(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "managed_config.toml")
	if err := os.WriteFile(path, []byte("[features]\nplugins = true\n"), 0o644); err != nil {
		t.Fatalf("failed to seed file: %v", err)
	}

	service := NewService(path)

	firstBackupPath, err := service.SaveValues(map[string]bool{"plugins": false})
	if err != nil {
		t.Fatalf("first SaveValues returned error: %v", err)
	}
	if firstBackupPath == "" {
		t.Fatalf("expected first backup path")
	}

	if err := os.WriteFile(path, []byte("[features]\nplugins = false\n"), 0o644); err != nil {
		t.Fatalf("failed to reseed current config: %v", err)
	}

	secondBackupPath, err := service.SaveValues(map[string]bool{"plugins": true})
	if err != nil {
		t.Fatalf("second SaveValues returned error: %v", err)
	}
	if secondBackupPath != "" {
		t.Fatalf("expected no second backup path, got %q", secondBackupPath)
	}

	backupData, err := os.ReadFile(firstBackupPath)
	if err != nil {
		t.Fatalf("failed to read original backup: %v", err)
	}
	if string(backupData) != "[features]\nplugins = true\n" {
		t.Fatalf("expected original backup to stay unchanged, got %s", string(backupData))
	}
}
