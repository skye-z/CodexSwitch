package features

type Confidence string

const (
	ConfidenceConfirmed Confidence = "confirmed"
	ConfidenceInferred  Confidence = "inferred"
)

type Definition struct {
	Key           string
	Label         string
	Description   string
	Confidence    string
	DefaultValue  bool
	BooleanTarget bool
	Tags          []string
}

func All() []Definition {
	return []Definition{
		{Key: "apps", Label: "Apps", Description: "Expose Codex apps integrations and related surfaces.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"integration"}},
		{Key: "codex_git_commit", Label: "Codex Git Commit", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"git"}},
		{Key: "collab", Label: "Collab", Description: "Legacy collaboration-related feature hint discovered from local runtime strings.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"collaboration"}},
		{Key: "collaboration_modes", Label: "Collaboration Modes", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"collaboration"}},
		{Key: "default_mode_request_user_input", Label: "Default Mode Request User Input", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"mode"}},
		{Key: "enable_request_compression", Label: "Request Compression", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"network"}},
		{Key: "fast_mode", Label: "Fast Mode", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"mode"}},
		{Key: "guardian_approval", Label: "Guardian Approval", Description: "When Codex needs approval for higher-risk actions, eligible approvals can be routed to a security reviewer flow instead of blocking on direct input.", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"safety"}},
		{Key: "image_detail_original", Label: "Image Detail Original", Description: "Let the model inspect tool-emitted images at full resolution instead of a resized approximation on supported models.", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"image"}},
		{Key: "image_generation", Label: "Image Generation", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"image"}},
		{Key: "personality", Label: "Personality", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"persona"}},
		{Key: "plugins", Label: "Plugins", Description: "Expose plugin surfaces and plugin execution paths.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"integration"}},
		{Key: "remote_models", Label: "Remote Models", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"model"}},
		{Key: "request_rule", Label: "Request Rule", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"mode"}},
		{Key: "responses_websockets", Label: "Responses WebSockets", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"network"}},
		{Key: "responses_websockets_v2", Label: "Responses WebSockets V2", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"network"}},
		{Key: "shell_snapshot", Label: "Shell Snapshot", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"shell"}},
		{Key: "shell_tool", Label: "Shell Tool", Description: "Legacy shell tool feature enum discovered from runtime strings.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"shell"}},
		{Key: "skill_mcp_dependency_install", Label: "Skill MCP Dependency Install", Description: "Allow skills to drive MCP dependency installation flows.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"mcp"}},
		{Key: "sqlite", Label: "SQLite", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"storage"}},
		{Key: "steer", Label: "Steer", Description: "Legacy steer feature enum discovered from runtime strings.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"ux"}},
		{Key: "tool_call_mcp_elicitation", Label: "Tool Call MCP Elicitation", Description: "Enable MCP elicitation during tool-call flows.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"mcp"}},
		{Key: "tool_search", Label: "Tool Search", Description: "Expose tool search entry points and supporting logic.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"tooling"}},
		{Key: "tool_suggest", Label: "Tool Suggest", Description: "Expose tool suggestion features inside Codex.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"tooling"}},
		{Key: "tui_app_server", Label: "TUI App Server", Description: "Legacy TUI app-server feature enum discovered from runtime strings.", Confidence: string(ConfidenceInferred), DefaultValue: false, BooleanTarget: true, Tags: []string{"window"}},
		{Key: "unified_exec", Label: "Unified Exec", Description: "", Confidence: string(ConfidenceConfirmed), DefaultValue: false, BooleanTarget: true, Tags: []string{"execution"}},
	}
}
