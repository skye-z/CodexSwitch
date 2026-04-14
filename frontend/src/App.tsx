import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, LoaderCircle, Search, X } from "lucide-react";

import { FeatureItem } from "@/components/feature-item";
import { FooterActions } from "@/components/footer-actions";
import { Button } from "@/components/ui/button";
import { applyFeatures, loadState, openProjectURL, resetDefaults } from "@/lib/wails";
import type { FeatureItem as FeatureItemType, StateResponse } from "@/lib/types";
import { Quit } from "../wailsjs/runtime/runtime";

type StatusState =
  | { tone: "idle"; text: string }
  | { tone: "success"; text: string }
  | { tone: "error"; text: string };

type LocaleKey = "zh" | "en";

type GroupKey = "core" | "approval" | "collaboration" | "model" | "runtime";

const dictionary: Record<
  LocaleKey,
  {
    ready: string;
    loading: string;
    configMissing: string;
    configLoaded: string;
    resetHint: string;
    applyFailed: string;
    resetFailed: string;
    openFailed: string;
    loadFailed: string;
    searchPlaceholder: string;
    noResults: string;
    reset: string;
    apply: string;
    applying: string;
    groups: Record<GroupKey, string>;
  }
> = {
  zh: {
    ready: "准备就绪",
    loading: "正在载入功能清单...",
    configMissing: "",
    configLoaded: "",
    resetHint: "已恢复到 CodexSwitch 内置建议值，点击应用后写入",
    applyFailed: "应用配置失败",
    resetFailed: "恢复默认失败",
    openFailed: "打开项目链接失败",
    loadFailed: "读取配置失败",
    searchPlaceholder: "搜索开关",
    noResults: "没有匹配的开关",
    reset: "恢复默认",
    apply: "应用",
    applying: "应用中...",
    groups: {
      core: "核心",
      approval: "审批与安全",
      collaboration: "协作",
      model: "模型与传输",
      runtime: "运行时与执行",
    },
  },
  en: {
    ready: "Ready",
    loading: "Loading feature manifest...",
    configMissing: "",
    configLoaded: "",
    resetHint: "Reset to CodexSwitch defaults. Click Apply to write changes.",
    applyFailed: "Failed to apply config",
    resetFailed: "Failed to reset defaults",
    openFailed: "Failed to open project URL",
    loadFailed: "Failed to load config",
    searchPlaceholder: "Search switches",
    noResults: "No matching switches",
    reset: "Reset",
    apply: "Apply",
    applying: "Applying...",
    groups: {
      core: "Core",
      approval: "Approval & Safety",
      collaboration: "Collaboration",
      model: "Model & Transport",
      runtime: "Shell & Runtime",
    },
  },
};

const featureCopy: Record<
  string,
  {
    zh: { label: string; description: string };
    en: { label: string; description: string };
  }
> = {
  apps: {
    zh: { label: "Apps", description: "控制 Codex 的 Apps 集成入口与相关表面。" },
    en: { label: "Apps", description: "Control Codex apps integrations and related surfaces." },
  },
  codex_git_commit: {
    zh: { label: "Codex Git Commit", description: "" },
    en: { label: "Codex Git Commit", description: "" },
  },
  collab: {
    zh: { label: "Collab", description: "本地运行时字符串中发现的旧协作类功能项。" },
    en: { label: "Collab", description: "Legacy collaboration-related feature discovered from runtime strings." },
  },
  collaboration_modes: {
    zh: { label: "Collaboration Modes", description: "" },
    en: { label: "Collaboration Modes", description: "" },
  },
  default_mode_request_user_input: {
    zh: { label: "Default Mode Request User Input", description: "" },
    en: { label: "Default Mode Request User Input", description: "" },
  },
  enable_request_compression: {
    zh: { label: "Request Compression", description: "" },
    en: { label: "Request Compression", description: "" },
  },
  fast_mode: {
    zh: { label: "Fast Mode", description: "" },
    en: { label: "Fast Mode", description: "" },
  },
  guardian_approval: {
    zh: { label: "Guardian Approval", description: "当 Codex 需要更高风险操作的审批时，可将符合条件的审批路由到安全审查流程，而不是直接阻塞等待人工输入。" },
    en: { label: "Guardian Approval", description: "When Codex needs approval for higher-risk actions, eligible approvals can be routed to a security reviewer flow instead of blocking on direct input." },
  },
  image_detail_original: {
    zh: { label: "Image Detail Original", description: "让模型在支持的模型上以原始分辨率查看工具输出图片，而不是缩略近似图。" },
    en: { label: "Image Detail Original", description: "Let the model inspect tool-emitted images at full resolution instead of a resized approximation on supported models." },
  },
  image_generation: {
    zh: { label: "Image Generation", description: "" },
    en: { label: "Image Generation", description: "" },
  },
  personality: {
    zh: { label: "Personality", description: "" },
    en: { label: "Personality", description: "" },
  },
  plugins: {
    zh: { label: "Plugins", description: "控制插件表面与插件执行路径。" },
    en: { label: "Plugins", description: "Control plugin surfaces and execution paths." },
  },
  remote_models: {
    zh: { label: "Remote Models", description: "" },
    en: { label: "Remote Models", description: "" },
  },
  request_rule: {
    zh: { label: "Request Rule", description: "" },
    en: { label: "Request Rule", description: "" },
  },
  responses_websockets: {
    zh: { label: "Responses WebSockets", description: "" },
    en: { label: "Responses WebSockets", description: "" },
  },
  responses_websockets_v2: {
    zh: { label: "Responses WebSockets V2", description: "" },
    en: { label: "Responses WebSockets V2", description: "" },
  },
  shell_snapshot: {
    zh: { label: "Shell Snapshot", description: "" },
    en: { label: "Shell Snapshot", description: "" },
  },
  shell_tool: {
    zh: { label: "Shell Tool", description: "本地字符串中发现的旧 shell tool 功能项。" },
    en: { label: "Shell Tool", description: "Legacy shell tool feature discovered from runtime strings." },
  },
  skill_mcp_dependency_install: {
    zh: { label: "Skill MCP Dependency Install", description: "控制 skill 驱动的 MCP 依赖安装流程。" },
    en: { label: "Skill MCP Dependency Install", description: "Control skill-driven MCP dependency installation flows." },
  },
  sqlite: {
    zh: { label: "SQLite", description: "" },
    en: { label: "SQLite", description: "" },
  },
  steer: {
    zh: { label: "Steer", description: "本地字符串中发现的旧 steer 功能项。" },
    en: { label: "Steer", description: "Legacy steer feature discovered from runtime strings." },
  },
  tool_call_mcp_elicitation: {
    zh: { label: "Tool Call MCP Elicitation", description: "控制工具调用流程中的 MCP elicitation。" },
    en: { label: "Tool Call MCP Elicitation", description: "Control MCP elicitation during tool-call flows." },
  },
  tool_search: {
    zh: { label: "Tool Search", description: "控制工具搜索入口与支持逻辑。" },
    en: { label: "Tool Search", description: "Control tool search entry points and supporting logic." },
  },
  tool_suggest: {
    zh: { label: "Tool Suggest", description: "控制工具建议功能。" },
    en: { label: "Tool Suggest", description: "Control tool suggestion features." },
  },
  tui_app_server: {
    zh: { label: "TUI App Server", description: "本地字符串中发现的旧 TUI app-server 功能项。" },
    en: { label: "TUI App Server", description: "Legacy TUI app-server feature discovered from runtime strings." },
  },
  unified_exec: {
    zh: { label: "Unified Exec", description: "" },
    en: { label: "Unified Exec", description: "" },
  },
};

function toFeatureRecord(features: FeatureItemType[]) {
  return Object.fromEntries(features.map((feature) => [feature.key, feature.value]));
}

function groupForFeature(key: string): GroupKey {
  if (["guardian_approval", "request_rule"].includes(key)) return "approval";
  if (["collaboration_modes", "default_mode_request_user_input", "personality"].includes(key)) return "collaboration";
  if (
    [
      "enable_request_compression",
      "remote_models",
      "responses_websockets",
      "responses_websockets_v2",
      "image_generation",
      "image_detail_original",
    ].includes(key)
  ) {
    return "model";
  }
  if (["shell_snapshot", "unified_exec", "sqlite", "codex_git_commit"].includes(key)) return "runtime";
  return "core";
}

export default function App() {
  const [state, setState] = useState<StateResponse | null>(null);
  const [features, setFeatures] = useState<FeatureItemType[]>([]);
  const [baseline, setBaseline] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [locale, setLocale] = useState<LocaleKey>(() =>
    navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en",
  );
  const [search, setSearch] = useState("");
  const t = dictionary[locale];
  const [status, setStatus] = useState<StatusState>({ tone: "idle", text: "" });

  useEffect(() => {
    let disposed = false;
    async function bootstrap() {
      try {
        const result = await loadState();
        if (disposed) return;
        setState(result);
        setFeatures(result.features);
        setBaseline(toFeatureRecord(result.features));
        setStatus({
          tone: "idle",
          text: result.fileExists ? dictionary[result.locale as LocaleKey]?.configLoaded ?? t.configLoaded : dictionary[result.locale as LocaleKey]?.configMissing ?? t.configMissing,
        });
      } catch (error) {
        if (disposed) return;
        setStatus({
          tone: "error",
          text: error instanceof Error ? error.message : t.loadFailed,
        });
      } finally {
        if (!disposed) {
          setLoading(false);
        }
      }
    }
    bootstrap();
    return () => {
      disposed = true;
    };
  }, []);

  const dirty = useMemo(() => {
    const current = toFeatureRecord(features);
    return Object.keys(current).some((key) => current[key] !== baseline[key]);
  }, [baseline, features]);

  const localizedFeatures = useMemo(
    () =>
      features.map((feature) => {
        const localized = featureCopy[feature.key]?.[locale];
        if (!localized) return feature;
        return {
          ...feature,
          label: localized.label,
          description: localized.description,
        };
      }),
    [features, locale],
  );

  const filteredGroups = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    const filtered = localizedFeatures.filter((feature) => {
      if (!keyword) return true;
      return [feature.key, feature.label, feature.description].some((value) =>
        value.toLowerCase().includes(keyword),
      );
    });

    const order: GroupKey[] = ["core", "approval", "collaboration", "model", "runtime"];
    return order
      .map((group) => ({
        key: group,
        title: t.groups[group],
        items: filtered.filter((feature) => groupForFeature(feature.key) === group),
      }))
      .filter((group) => group.items.length > 0);
  }, [localizedFeatures, search, t]);

  useEffect(() => {
    if (!status.text) {
      return;
    }
    const timer = window.setTimeout(() => {
      setStatus((current) => (current.text ? { ...current, text: "" } : current));
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [status.text]);

  function handleToggle(key: string, value: boolean) {
    setFeatures((current) =>
      current.map((feature) => (feature.key === key ? { ...feature, value, managed: true } : feature)),
    );
  }

  async function handleApply() {
    try {
      setApplying(true);
      const result = await applyFeatures(toFeatureRecord(features));
      setState(result.state);
      setFeatures(result.state.features);
      setBaseline(toFeatureRecord(result.state.features));
      setStatus({
        tone: "success",
        text: result.backupPath
          ? `${result.message}，已创建备份：${result.backupPath}`
          : result.message,
      });
    } catch (error) {
      setStatus({
        tone: "error",
        text: error instanceof Error ? error.message : t.applyFailed,
      });
    } finally {
      setApplying(false);
    }
  }

  async function handleReset() {
    try {
      const result = await resetDefaults();
      setFeatures(result.features.map((feature) => ({ ...feature, managed: false })));
      setStatus({ tone: "idle", text: t.resetHint });
    } catch (error) {
      setStatus({
        tone: "error",
        text: error instanceof Error ? error.message : t.resetFailed,
      });
    }
  }

  async function handleOpenProject() {
    try {
      await openProjectURL();
    } catch (error) {
      setStatus({
        tone: "error",
        text: error instanceof Error ? error.message : t.openFailed,
      });
    }
  }

  function handleQuit() {
    Quit();
  }

  return (
    <div className="app-shell">
      <div className="relative flex h-full flex-col">
        <header className="drag-region flex h-12 items-center justify-between border-b border-white/8 bg-[var(--panel)] px-3 pl-4">
          <Button
            variant="ghost"
            className="no-drag -ml-3 h-auto justify-start px-3 py-0 text-left text-[15px] font-bold tracking-[0.02em] text-[var(--foreground)] hover:bg-transparent"
            onClick={handleOpenProject}
          >
            CodexSwitch
          </Button>
          <Button variant="ghost" size="icon" className="no-drag text-[var(--muted)] hover:bg-white/8" onClick={handleQuit}>
            <X className="h-4 w-4" />
          </Button>
        </header>

        {loading ? (
          <div className="flex flex-1 items-center justify-center gap-2 text-[11px] text-[var(--muted)]">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            {t.loading}
          </div>
        ) : (
          <>
            <div className="border-b border-white/6 bg-[var(--background-soft)] px-2 py-2">
              <div className="no-drag flex items-center gap-1 rounded-[7px] border border-white/8 bg-[#111a26] px-1.5 py-1">
                <Search className="h-3 w-3 shrink-0 text-[var(--muted)]" />
                <input
                  className="w-full border-0 bg-transparent p-0 text-[7px] leading-none text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t.searchPlaceholder}
                  style={{ fontSize: "12px" }}
                  value={search}
                />
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2 scrollbar-thin">
              {filteredGroups.length > 0 ? (
                <div className="space-y-3">
                  {filteredGroups.map((group) => (
                    <section key={group.key}>
                      <div className="mb-1 px-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                        {group.title}
                      </div>
                      <div className="space-y-1.5">
                        {group.items.map((feature) => (
                          <FeatureItem
                            feature={feature}
                            key={feature.key}
                            dirty={feature.value !== baseline[feature.key]}
                            onToggle={handleToggle}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              ) : (
                <div className="rounded-[12px] border border-white/8 bg-[#111a26] px-3 py-3 text-[11px] text-[var(--muted)]">
                  {t.noResults}
                </div>
              )}
            </div>

            <footer className="border-t border-white/8 bg-[var(--panel)] px-2 py-2">
              {status.text ? (
                <div
                  className={[
                    "mb-2 flex min-h-10 items-start gap-2 rounded-[10px] border px-2.5 py-2 text-[10px] leading-[1.45]",
                    status.tone === "error"
                      ? "border-amber-300/20 bg-[rgba(242,197,107,0.08)] text-amber-100"
                      : "border-cyan-300/20 bg-[rgba(92,199,255,0.08)] text-cyan-100",
                  ].join(" ")}
                >
                  <AlertTriangle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${status.tone === "error" ? "text-amber-200" : "text-cyan-200/70"}`}
                  />
                  <span>{status.text}</span>
                </div>
              ) : null}
              <FooterActions
                dirty={dirty}
                isApplying={applying}
                labels={{ reset: t.reset, apply: t.apply, applying: t.applying }}
                onApply={handleApply}
                onReset={handleReset}
              />
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
