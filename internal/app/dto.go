package app

type FeatureItem struct {
	Key          string   `json:"key"`
	Label        string   `json:"label"`
	Description  string   `json:"description"`
	Confidence   string   `json:"confidence"`
	DefaultValue bool     `json:"defaultValue"`
	Tags         []string `json:"tags"`
	Value        bool     `json:"value"`
	Managed      bool     `json:"managed"`
}

type StateResponse struct {
	ConfigPath string        `json:"configPath"`
	ProjectURL string        `json:"projectURL"`
	FileExists bool          `json:"fileExists"`
	Locale     string        `json:"locale"`
	Features   []FeatureItem `json:"features"`
}

type ApplyResponse struct {
	State      StateResponse `json:"state"`
	BackupPath string        `json:"backupPath"`
	Message    string        `json:"message"`
}

type ResetResponse struct {
	Features []FeatureItem `json:"features"`
}
