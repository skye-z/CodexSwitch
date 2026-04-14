package main

import (
	"context"
	"os"
	"sort"
	"strings"

	internalapp "codexswitch/internal/app"
	"codexswitch/internal/config"
	"codexswitch/internal/features"

	wruntime "github.com/wailsapp/wails/v2/pkg/runtime"
)

const projectURL = "http://github.com/skye-z/CodexSwitch"

type App struct {
	ctx     context.Context
	service *config.Service
}

func NewApp() *App {
	return &App{
		service: config.NewService(config.MustDefaultManagedConfigPath()),
	}
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *App) LoadState() (*internalapp.StateResponse, error) {
	featureValues, fileExists, err := a.service.LoadValues()
	if err != nil {
		return nil, err
	}

	manifest := features.All()
	items := make([]internalapp.FeatureItem, 0, len(manifest))
	for _, definition := range manifest {
		if definition.Confidence != string(features.ConfidenceConfirmed) || !definition.BooleanTarget {
			continue
		}
		value, ok := featureValues[definition.Key]
		if !ok {
			value = definition.DefaultValue
		}
		items = append(items, internalapp.FeatureItem{
			Key:          definition.Key,
			Label:        definition.Label,
			Description:  definition.Description,
			Confidence:   definition.Confidence,
			DefaultValue: definition.DefaultValue,
			Tags:         definition.Tags,
			Value:        value,
			Managed:      ok,
		})
	}

	sort.SliceStable(items, func(i, j int) bool {
		if items[i].Confidence != items[j].Confidence {
			return items[i].Confidence == string(features.ConfidenceConfirmed)
		}
		return items[i].Label < items[j].Label
	})

	return &internalapp.StateResponse{
		ConfigPath: projectURLSafePath(a.service.Path()),
		ProjectURL: projectURL,
		FileExists: fileExists,
		Locale:     detectLocale(),
		Features:   items,
	}, nil
}

func (a *App) ApplyFeatures(values map[string]bool) (*internalapp.ApplyResponse, error) {
	backupPath, err := a.service.SaveValues(values)
	if err != nil {
		return nil, err
	}

	state, err := a.LoadState()
	if err != nil {
		return nil, err
	}

	return &internalapp.ApplyResponse{
		State:      *state,
		BackupPath: projectURLSafePath(backupPath),
		Message:    "配置已写入 managed_config.toml",
	}, nil
}

func (a *App) ResetDefaults() (*internalapp.ResetResponse, error) {
	manifest := features.All()
	items := make([]internalapp.FeatureItem, 0, len(manifest))
	for _, definition := range manifest {
		if definition.Confidence != string(features.ConfidenceConfirmed) || !definition.BooleanTarget {
			continue
		}
		items = append(items, internalapp.FeatureItem{
			Key:          definition.Key,
			Label:        definition.Label,
			Description:  definition.Description,
			Confidence:   definition.Confidence,
			DefaultValue: definition.DefaultValue,
			Tags:         definition.Tags,
			Value:        definition.DefaultValue,
			Managed:      false,
		})
	}
	sort.SliceStable(items, func(i, j int) bool { return items[i].Label < items[j].Label })
	return &internalapp.ResetResponse{Features: items}, nil
}

func (a *App) OpenProjectURL() error {
	if a.ctx == nil {
		return nil
	}
	wruntime.BrowserOpenURL(a.ctx, projectURL)
	return nil
}

func projectURLSafePath(path string) string {
	if path == "" {
		return ""
	}
	return path
}

func detectLocale() string {
	for _, key := range []string{"LC_ALL", "LC_MESSAGES", "LANG"} {
		value := strings.TrimSpace(strings.ToLower(os.Getenv(key)))
		if strings.HasPrefix(value, "zh") {
			return "zh"
		}
	}
	return "en"
}
