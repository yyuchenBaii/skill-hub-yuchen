import { Skill, SkillSource, SkillSourceType, SourcePlatform } from "./types";

const PLATFORM_VISUALS: Record<SourcePlatform, { color: string; bg: string }> = {
  github: { color: "#8b949e", bg: "rgba(139,148,158,0.12)" },
  npm: { color: "#cb3837", bg: "rgba(203,56,55,0.12)" },
  pypi: { color: "#3775a9", bg: "rgba(55,117,169,0.12)" },
  huggingface: { color: "#d4a017", bg: "rgba(212,160,23,0.14)" },
  smithery: { color: "#8a63d2", bg: "rgba(138,99,210,0.14)" },
  remote: { color: "#5b8faa", bg: "rgba(91,143,170,0.12)" },
  local: { color: "#4caf82", bg: "rgba(76,175,130,0.12)" },
};

const TYPE_LABELS: Record<SkillSourceType, string> = {
  github_repo: "GitHub 仓库",
  package_registry: "包生态",
  remote_zip: "远程压缩包",
  local_upload: "本地导入",
};

function inferSourceType(platform: SourcePlatform): SkillSourceType {
  if (platform === "github") return "github_repo";
  if (platform === "remote") return "remote_zip";
  if (platform === "local") return "local_upload";
  return "package_registry";
}

function platformLabel(platform: SourcePlatform): string {
  if (platform === "github") return "GitHub";
  if (platform === "npm") return "npm";
  if (platform === "pypi") return "PyPI";
  if (platform === "huggingface") return "Hugging Face";
  if (platform === "smithery") return "Smithery";
  if (platform === "remote") return "Remote URL";
  return "Local Upload";
}

export interface SkillSourcePresentation {
  type: SkillSourceType;
  platform: SourcePlatform;
  chipLabel: string;
  chipColor: string;
  chipBg: string;
  typeLabel: string;
  platformLabel: string;
  href?: string;
  hrefLabel?: string;
  summary: string;
  fileSummary?: string;
}

export function normalizeSkillSource(skill: Skill): SkillSource {
  if (skill.source) return skill.source;

  return {
    type: inferSourceType(skill.sourcePlatform),
    platform: skill.sourcePlatform,
    url: skill.sourceUrl || undefined,
    packageName: skill.name,
  };
}

export function getSkillSourcePresentation(skill: Skill): SkillSourcePresentation {
  const source = normalizeSkillSource(skill);
  const visual = PLATFORM_VISUALS[source.platform];
  const primaryLabel =
    source.type === "package_registry" ? platformLabel(source.platform) : TYPE_LABELS[source.type];
  const href = source.url || undefined;
  const hrefLabel =
    source.type === "github_repo"
      ? "查看仓库"
      : source.type === "package_registry"
      ? "查看包详情"
      : source.type === "remote_zip"
      ? "查看远程地址"
      : undefined;

  let summary = "";
  if (source.type === "github_repo") {
    const branchSuffix = source.branch ? ` · ${source.branch}` : "";
    const dirSuffix = source.subdirectory ? ` · 子目录 ${source.subdirectory}` : "";
    summary = `来自 GitHub 仓库${branchSuffix}${dirSuffix}`;
  } else if (source.type === "package_registry") {
    const pkg = source.packageName || skill.name;
    const version = source.packageVersion ? `@${source.packageVersion}` : "";
    summary = `${platformLabel(source.platform)} 包 ${pkg}${version}`;
  } else if (source.type === "remote_zip") {
    summary = "通过远程压缩包或通用 URL 引入";
  } else {
    const count = source.files?.length ?? 0;
    summary = count > 0 ? `本地导入，已登记 ${count} 个文件` : "本地导入，等待上传文件";
  }

  const totalSize =
    source.files && source.files.length > 0
      ? source.files.reduce((sum, file) => sum + file.size, 0)
      : 0;
  const fileSummary =
    source.type === "local_upload" && totalSize > 0
      ? `${source.files?.length ?? 0} 个文件 · ${(totalSize / 1024).toFixed(1)} KB`
      : undefined;

  return {
    type: source.type,
    platform: source.platform,
    chipLabel: primaryLabel,
    chipColor: visual.color,
    chipBg: visual.bg,
    typeLabel: TYPE_LABELS[source.type],
    platformLabel: platformLabel(source.platform),
    href,
    hrefLabel,
    summary,
    fileSummary,
  };
}
