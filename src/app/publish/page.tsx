"use client";

import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LocalSkillFile, SkillDependency, SkillSource, SkillSourceType, SourcePlatform } from "@/lib/types";

const STEPS = ["基础锚定", "来源登记", "运行约束"];
const SOURCE_OPTIONS: Array<{ type: SkillSourceType; title: string; description: string }> = [
  { type: "github_repo", title: "GitHub 仓库", description: "适合公开仓库、分支和子目录都明确的技能来源。" },
  { type: "package_registry", title: "包生态", description: "适合 npm、PyPI、Smithery、Hugging Face 等标准分发渠道。" },
  { type: "remote_zip", title: "远程压缩包", description: "适合 ZIP、tarball 或任意稳定可访问的下载链接。" },
  { type: "local_upload", title: "本地导入", description: "适合开发中或尚未托管的 Skill 包，浏览器仅登记文件元信息。" },
];

type DependencyDraft = {
  name: string;
  type: SkillDependency["type"];
  required: boolean;
  description: string;
};

type FormState = {
  id: string;
  displayName: string;
  description: string;
  category: string;
  ecosystemsInput: string;
  sourceType: SkillSourceType;
  githubUrl: string;
  githubBranch: string;
  githubSubdirectory: string;
  registryPlatform: SourcePlatform;
  packageName: string;
  packageVersion: string;
  registryUrl: string;
  remoteUrl: string;
  localFiles: LocalSkillFile[];
  sourceNotes: string;
  installCommand: string;
  dependencies: DependencyDraft[];
};

const DEFAULT_FORM: FormState = {
  id: "",
  displayName: "",
  description: "",
  category: "工具",
  ecosystemsInput: "",
  sourceType: "github_repo",
  githubUrl: "",
  githubBranch: "main",
  githubSubdirectory: "",
  registryPlatform: "npm",
  packageName: "",
  packageVersion: "",
  registryUrl: "",
  remoteUrl: "",
  localFiles: [],
  sourceNotes: "",
  installCommand: "",
  dependencies: [],
};

function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `skill-${Date.now()}`;
}

function inferPlatform(form: FormState): SourcePlatform {
  if (form.sourceType === "github_repo") return "github";
  if (form.sourceType === "remote_zip") return "remote";
  if (form.sourceType === "local_upload") return "local";
  return form.registryPlatform;
}

function inferSourceUrl(form: FormState): string {
  if (form.sourceType === "github_repo") return form.githubUrl.trim();
  if (form.sourceType === "package_registry") return form.registryUrl.trim();
  if (form.sourceType === "remote_zip") return form.remoteUrl.trim();
  return "";
}

function buildSource(form: FormState): SkillSource {
  if (form.sourceType === "github_repo") {
    return {
      type: "github_repo",
      platform: "github",
      url: form.githubUrl.trim(),
      branch: form.githubBranch.trim() || "main",
      subdirectory: form.githubSubdirectory.trim() || undefined,
      notes: form.sourceNotes.trim() || undefined,
    };
  }

  if (form.sourceType === "package_registry") {
    return {
      type: "package_registry",
      platform: form.registryPlatform,
      url: form.registryUrl.trim() || undefined,
      packageName: form.packageName.trim(),
      packageVersion: form.packageVersion.trim() || undefined,
      notes: form.sourceNotes.trim() || undefined,
    };
  }

  if (form.sourceType === "remote_zip") {
    return {
      type: "remote_zip",
      platform: "remote",
      url: form.remoteUrl.trim(),
      notes: form.sourceNotes.trim() || undefined,
    };
  }

  return {
    type: "local_upload",
    platform: "local",
    files: form.localFiles,
    notes: form.sourceNotes.trim() || undefined,
  };
}

function inferInstallCommand(form: FormState, generatedId: string): string {
  if (form.installCommand.trim()) return form.installCommand.trim();
  if (form.sourceType === "github_repo") return `skillhub install ${generatedId} --from ${form.githubUrl.trim()}`;
  if (form.sourceType === "package_registry") {
    const pkg = form.packageName.trim() || generatedId;
    return `skillhub install ${pkg}`;
  }
  if (form.sourceType === "remote_zip") return `skillhub install ${generatedId} --from ${form.remoteUrl.trim()}`;
  return `skillhub import ./local/${generatedId}.zip`;
}

function stepIsValid(step: number, form: FormState): boolean {
  if (step === 0) {
    return Boolean(form.displayName.trim() && form.description.trim());
  }
  if (step === 1) {
    if (form.sourceType === "github_repo") return Boolean(form.githubUrl.trim());
    if (form.sourceType === "package_registry") return Boolean(form.packageName.trim());
    if (form.sourceType === "remote_zip") return Boolean(form.remoteUrl.trim());
    return form.localFiles.length > 0;
  }
  return true;
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8 }}>
      {children}
    </label>
  );
}

function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        backgroundColor: "var(--bg-secondary)",
        border: "1px solid var(--border)",
        borderRadius: 8,
        padding: "12px 16px",
        color: "var(--text-primary)",
        outline: "none",
        fontFamily: props.type === "text" && props.placeholder?.includes("skillhub") ? "monospace" : undefined,
        fontSize: props.type === "text" && props.placeholder?.includes("skillhub") ? 12 : undefined,
        ...props.style,
      }}
    />
  );
}

function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      style={{
        width: "100%",
        backgroundColor: "var(--bg-secondary)",
        border: "1px solid var(--border)",
        borderRadius: 8,
        padding: "12px 16px",
        color: "var(--text-primary)",
        outline: "none",
        resize: "none",
        ...props.style,
      }}
    />
  );
}

export default function PublishSkillPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormState>(DEFAULT_FORM);
  const [isDeploying, setIsDeploying] = useState(false);

  const ecosystemPreview = useMemo(
    () => formData.ecosystemsInput.split(",").map((item) => item.trim()).filter(Boolean),
    [formData.ecosystemsInput]
  );

  const handleNext = () => {
    if (currentStep < STEPS.length - 1 && stepIsValid(currentStep, formData)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const addDependency = () => {
    setFormData((prev) => ({
      ...prev,
      dependencies: [
        ...prev.dependencies,
        { name: "", type: "env", required: true, description: "" },
      ],
    }));
  };

  const updateDependency = (index: number, field: keyof DependencyDraft, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      dependencies: prev.dependencies.map((dep, depIndex) =>
        depIndex === index ? { ...dep, [field]: value } : dep
      ),
    }));
  };

  const removeDependency = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      dependencies: prev.dependencies.filter((_, depIndex) => depIndex !== index),
    }));
  };

  const handleLocalFiles = (files: FileList | null) => {
    const fileList = Array.from(files ?? []).map((file) => ({ name: file.name, size: file.size }));
    setFormData((prev) => ({ ...prev, localFiles: fileList }));
  };

  const startDeploy = async () => {
    setIsDeploying(true);

    const generatedId = formData.id.trim() || `s-user-${slugify(formData.displayName)}`;
    const source = buildSource(formData);
    const sourcePlatform = inferPlatform(formData);
    const sourceUrl = inferSourceUrl(formData);
    const installCommand = inferInstallCommand(formData, generatedId);
    const ecosystems = ecosystemPreview.length > 0 ? ecosystemPreview : ["独立运行"];

    const newSkill = {
      id: generatedId,
      name: generatedId,
      displayName: formData.displayName.trim() || "Unknown Skill",
      description: formData.description.trim() || "A skill awaiting description.",
      category: formData.category,
      sourcePlatform,
      sourceUrl,
      source,
      author: "Local Host",
      authorId: "u-local",
      version: "1.0.0",
      installCommand,
      installs: 0,
      tags: [formData.category, source.type === "local_upload" ? "本地导入" : source.type === "package_registry" ? "包生态" : "自定义来源"],
      authorAvatar: "👤",
      authorReputation: 1,
      updatedAt: new Date().toISOString().split("T")[0],
      ecosystems,
      dependencies: formData.dependencies,
      certifiedSteps: { safety: "pending", completeness: "pending", executability: "pending" },
      safetyStatus: "pending",
    };

    const existing = JSON.parse(localStorage.getItem("custom_skills") || "[]");
    localStorage.setItem("custom_skills", JSON.stringify([newSkill, ...existing]));

    await new Promise((resolve) => setTimeout(resolve, 800));
    router.push(`/review/${generatedId}`);
  };

  return (
    <div style={{ minHeight: "calc(100vh - 56px)", backgroundColor: "var(--bg-main)", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 4, width: "100%", backgroundColor: "var(--bg-secondary)" }}>
        <div
          style={{
            height: "100%",
            width: `${((currentStep + 1) / STEPS.length) * 100}%`,
            backgroundColor: "#4CAF82",
            transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </div>

      <div style={{ flex: 1, display: "flex", maxWidth: 1080, margin: "0 auto", width: "100%", padding: "40px 24px" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ marginBottom: 40, display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                backgroundColor: "rgba(76,175,130,0.1)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#4CAF82",
              }}
            >
              <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <line x1="12" y1="22" x2="12" y2="12" />
                <line x1="12" y1="12" x2="22.5" y2="6.5" />
                <line x1="12" y1="12" x2="1.5" y2="6.5" />
              </svg>
            </div>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em", margin: 0 }}>
                发布全新 Skill
              </h1>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>
                先声明来源类型，再进入安全审查。GitHub、标准包源、远程压缩包和本地导入会走不同登记路径。
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            {STEPS.map((stepLabel, idx) => (
              <div
                key={stepLabel}
                style={{
                  flex: 1,
                  height: 36,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  backgroundColor: currentStep === idx ? "var(--bg-card)" : "transparent",
                  color: currentStep === idx ? "#4CAF82" : "var(--text-muted)",
                  border: currentStep === idx ? "1px solid #4CAF82" : "1px solid var(--border)",
                  cursor: idx <= currentStep ? "pointer" : "default",
                }}
                onClick={() => idx <= currentStep && setCurrentStep(idx)}
              >
                <span style={{ marginRight: 6, opacity: 0.5 }}>0{idx + 1}</span>
                {stepLabel}
              </div>
            ))}
          </div>

          <div style={{ flex: 1, backgroundColor: "var(--bg-card)", padding: 32, borderRadius: 16, border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 24 }}>
            {currentStep === 0 && (
              <>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)", borderBottom: "1px solid var(--border)", paddingBottom: 16, marginBottom: 8 }}>
                  基础身份锚定
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div>
                    <FieldLabel>唯一标识符 (可选)</FieldLabel>
                    <Input
                      type="text"
                      placeholder="例如: s-org-scraper"
                      value={formData.id}
                      onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                    />
                  </div>
                  <div>
                    <FieldLabel>显示名称</FieldLabel>
                    <Input
                      type="text"
                      placeholder="例如: 商业选址排雷专家"
                      value={formData.displayName}
                      onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                    />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div>
                    <FieldLabel>分类</FieldLabel>
                    <Input
                      type="text"
                      placeholder="例如: 数据、自动化、协作"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />
                  </div>
                  <div>
                    <FieldLabel>对接生态</FieldLabel>
                    <Input
                      type="text"
                      placeholder="例如: GitHub, 飞书, 高德"
                      value={formData.ecosystemsInput}
                      onChange={(e) => setFormData({ ...formData, ecosystemsInput: e.target.value })}
                    />
                  </div>
                </div>
                {ecosystemPreview.length > 0 && (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {ecosystemPreview.map((ecosystem) => (
                      <span
                        key={ecosystem}
                        style={{
                          fontSize: 11,
                          color: "var(--text-muted)",
                          backgroundColor: "var(--bg-secondary)",
                          border: "1px solid var(--border-light)",
                          padding: "4px 8px",
                          borderRadius: 999,
                        }}
                      >
                        {ecosystem}
                      </span>
                    ))}
                  </div>
                )}
                <div>
                  <FieldLabel>功能概览</FieldLabel>
                  <Textarea
                    rows={4}
                    placeholder="清晰说明这个 Skill 的能力边界、典型输入和主要产出。"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
              </>
            )}

            {currentStep === 1 && (
              <>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)", borderBottom: "1px solid var(--border)", paddingBottom: 16, marginBottom: 8 }}>
                  来源登记
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
                  {SOURCE_OPTIONS.map((option) => {
                    const active = formData.sourceType === option.type;
                    return (
                      <button
                        key={option.type}
                        onClick={() => setFormData({ ...formData, sourceType: option.type })}
                        style={{
                          textAlign: "left",
                          backgroundColor: active ? "rgba(76,175,130,0.08)" : "var(--bg-secondary)",
                          border: active ? "1px solid #4CAF82" : "1px solid var(--border)",
                          borderRadius: 12,
                          padding: "14px 16px",
                          cursor: "pointer",
                        }}
                      >
                        <div style={{ fontSize: 14, fontWeight: 600, color: active ? "#4CAF82" : "var(--text-primary)", marginBottom: 6 }}>
                          {option.title}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>{option.description}</div>
                      </button>
                    );
                  })}
                </div>

                {formData.sourceType === "github_repo" && (
                  <div style={{ display: "grid", gridTemplateColumns: "1.5fr 0.8fr 0.9fr", gap: 16 }}>
                    <div>
                      <FieldLabel>仓库地址</FieldLabel>
                      <Input
                        type="text"
                        placeholder="https://github.com/your-org/skill-repo"
                        value={formData.githubUrl}
                        onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                      />
                    </div>
                    <div>
                      <FieldLabel>分支</FieldLabel>
                      <Input
                        type="text"
                        placeholder="main"
                        value={formData.githubBranch}
                        onChange={(e) => setFormData({ ...formData, githubBranch: e.target.value })}
                      />
                    </div>
                    <div>
                      <FieldLabel>子目录</FieldLabel>
                      <Input
                        type="text"
                        placeholder="skills/location"
                        value={formData.githubSubdirectory}
                        onChange={(e) => setFormData({ ...formData, githubSubdirectory: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                {formData.sourceType === "package_registry" && (
                  <>
                    <div style={{ display: "grid", gridTemplateColumns: "0.7fr 1fr 0.8fr", gap: 16 }}>
                      <div>
                        <FieldLabel>分发平台</FieldLabel>
                        <select
                          value={formData.registryPlatform}
                          onChange={(e) => setFormData({ ...formData, registryPlatform: e.target.value as SourcePlatform })}
                          style={{ width: "100%", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8, padding: "12px 16px", color: "var(--text-primary)", outline: "none" }}
                        >
                          <option value="npm">npm</option>
                          <option value="pypi">PyPI</option>
                          <option value="smithery">Smithery</option>
                          <option value="huggingface">Hugging Face</option>
                        </select>
                      </div>
                      <div>
                        <FieldLabel>包名</FieldLabel>
                        <Input
                          type="text"
                          placeholder="@org/skill-package"
                          value={formData.packageName}
                          onChange={(e) => setFormData({ ...formData, packageName: e.target.value })}
                        />
                      </div>
                      <div>
                        <FieldLabel>版本</FieldLabel>
                        <Input
                          type="text"
                          placeholder="latest 或 1.2.0"
                          value={formData.packageVersion}
                          onChange={(e) => setFormData({ ...formData, packageVersion: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <FieldLabel>包详情链接 (可选)</FieldLabel>
                      <Input
                        type="text"
                        placeholder="https://www.npmjs.com/package/your-skill"
                        value={formData.registryUrl}
                        onChange={(e) => setFormData({ ...formData, registryUrl: e.target.value })}
                      />
                    </div>
                  </>
                )}

                {formData.sourceType === "remote_zip" && (
                  <div>
                    <FieldLabel>远程地址</FieldLabel>
                    <Input
                      type="text"
                      placeholder="https://example.com/skills/location-intelligence.zip"
                      value={formData.remoteUrl}
                      onChange={(e) => setFormData({ ...formData, remoteUrl: e.target.value })}
                    />
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 8, lineHeight: 1.5 }}>
                      适合远程 ZIP、tarball 或固定清单文件。建议保证下载地址稳定可追溯。
                    </p>
                  </div>
                )}

                {formData.sourceType === "local_upload" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <FieldLabel>上传本地文件</FieldLabel>
                      <Input
                        type="file"
                        multiple
                        onChange={(e) => handleLocalFiles(e.target.files)}
                        style={{ padding: "10px 12px" }}
                      />
                      <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 8, lineHeight: 1.5 }}>
                        当前演示版只登记文件名和大小，不会在浏览器里长期保存文件实体。
                      </p>
                    </div>
                    {formData.localFiles.length > 0 && (
                      <div style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                        {formData.localFiles.map((file) => (
                          <div key={file.name} style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 12, color: "var(--text-secondary)" }}>
                            <span>{file.name}</span>
                            <span style={{ color: "var(--text-muted)" }}>{(file.size / 1024).toFixed(1)} KB</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <FieldLabel>来源备注 (可选)</FieldLabel>
                  <Textarea
                    rows={3}
                    placeholder="例如：需要先进入子目录安装，或仅支持 Linux 沙盒。"
                    value={formData.sourceNotes}
                    onChange={(e) => setFormData({ ...formData, sourceNotes: e.target.value })}
                  />
                </div>

                <div>
                  <FieldLabel>安装指令 (可选)</FieldLabel>
                  <Input
                    type="text"
                    placeholder="例如: skillhub install your-skill"
                    value={formData.installCommand}
                    onChange={(e) => setFormData({ ...formData, installCommand: e.target.value })}
                    style={{ fontFamily: "monospace", fontSize: 12 }}
                  />
                  <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 8 }}>
                    不填时系统会根据来源类型生成一条默认安装指令，避免把所有来源都伪装成 GitHub。
                  </p>
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)", borderBottom: "1px solid var(--border)", paddingBottom: 16, marginBottom: 8 }}>
                  运行前置约束
                </h2>
                <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 8 }}>
                  把真正影响安装和运行的依赖显式声明出来。这里的目标不是“写得满”，而是让审查方知道这个 Skill 需要什么。
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {formData.dependencies.map((dep, index) => (
                    <div key={`${dep.name}-${index}`} style={{ display: "flex", alignItems: "flex-start", gap: 12, backgroundColor: "var(--bg-secondary)", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
                      <select
                        value={dep.type}
                        onChange={(e) => updateDependency(index, "type", e.target.value)}
                        style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)", border: "1px solid var(--border)", padding: "8px", borderRadius: 6, outline: "none" }}
                      >
                        <option value="env">ENV 变量</option>
                        <option value="package">依赖包</option>
                        <option value="tool">系统工具</option>
                      </select>

                      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                        <Input
                          type="text"
                          placeholder={dep.type === "env" ? "例如: OPENAI_API_KEY" : dep.type === "package" ? "例如: requests" : "例如: ffmpeg"}
                          value={dep.name}
                          onChange={(e) => updateDependency(index, "name", e.target.value)}
                          style={{ backgroundColor: "var(--bg-main)", fontFamily: "monospace", fontSize: 13, padding: "8px 12px" }}
                        />
                        <Input
                          type="text"
                          placeholder="用途说明，例如: 运行时鉴权所需"
                          value={dep.description}
                          onChange={(e) => updateDependency(index, "description", e.target.value)}
                          style={{ backgroundColor: "var(--bg-main)", fontSize: 12, padding: "8px 12px" }}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
                        <label style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--text-secondary)", cursor: "pointer" }}>
                          <input type="checkbox" checked={dep.required} onChange={(e) => updateDependency(index, "required", e.target.checked)} />
                          必需
                        </label>
                        <button onClick={() => removeDependency(index)} style={{ background: "none", border: "none", color: "#FF3366", cursor: "pointer", fontSize: 18, padding: 0 }}>
                          ×
                        </button>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addDependency}
                    style={{
                      backgroundColor: "transparent",
                      border: "1px dashed var(--border)",
                      color: "var(--text-secondary)",
                      padding: "12px",
                      borderRadius: 10,
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    + 增加依赖声明
                  </button>
                </div>

                {!isDeploying ? (
                  <button
                    onClick={startDeploy}
                    style={{
                      marginTop: 32,
                      width: "100%",
                      backgroundColor: "var(--text-primary)",
                      color: "var(--bg-main)",
                      border: "none",
                      padding: "16px 0",
                      borderRadius: 10,
                      fontSize: 15,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    提交清单，进入安全审查队列 →
                  </button>
                ) : (
                  <div style={{ marginTop: 32, width: "100%", backgroundColor: "var(--bg-main)", borderRadius: 10, padding: 16, display: "flex", justifyContent: "center" }}>
                    <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>正在整理来源清单...</span>
                  </div>
                )}
              </>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
            <button
              onClick={handlePrev}
              style={{
                backgroundColor: "transparent",
                border: "none",
                color: currentStep > 0 ? "var(--text-secondary)" : "transparent",
                fontSize: 14,
                fontWeight: 600,
                cursor: currentStep > 0 ? "pointer" : "default",
                padding: 0,
              }}
            >
              ← 返回上一步
            </button>
            {currentStep < STEPS.length - 1 && (
              <button
                onClick={handleNext}
                disabled={!stepIsValid(currentStep, formData)}
                style={{
                  backgroundColor: stepIsValid(currentStep, formData) ? "#4CAF82" : "rgba(76,175,130,0.35)",
                  color: "#FFF",
                  border: "none",
                  padding: "10px 32px",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: stepIsValid(currentStep, formData) ? "pointer" : "not-allowed",
                }}
              >
                下一步
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
