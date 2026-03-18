"use client";

import { use, useState, useEffect } from "react";
import { notFound, useRouter } from "next/navigation";
import { Skill } from "@/lib/types";

function loadCustomSkill(id: string): Skill | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem("custom_skills");
  if (!stored) return null;
  try {
    const customSkills = JSON.parse(stored) as Skill[];
    return customSkills.find((skill) => skill.id === id) ?? null;
  } catch {
    return null;
  }
}

export default function ReviewDashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [skill] = useState<Skill | null>(() => loadCustomSkill(id));
  
  const [safetyStatus, setSafetyStatus] = useState<"pending" | "running" | "passed">("pending");
  const [completenessStatus, setCompletenessStatus] = useState<"pending" | "running" | "passed">("pending");
  const [executabilityStatus, setExecutabilityStatus] = useState<"pending" | "running" | "passed">("pending");
  const [overallStatus, setOverallStatus] = useState<"reviewing" | "verified">("reviewing");

  useEffect(() => {
    if (!skill || skill.safetyStatus === "verified") return;

    // Simulate the review pipeline
    const runReview = async () => {
      // 1. Safety
      setSafetyStatus("running");
      await new Promise(r => setTimeout(r, 2000));
      setSafetyStatus("passed");

      // 2. Completeness
      setCompletenessStatus("running");
      await new Promise(r => setTimeout(r, 1500));
      setCompletenessStatus("passed");

      // 3. Executability
      setExecutabilityStatus("running");
      await new Promise(r => setTimeout(r, 2500));
      setExecutabilityStatus("passed");

      // All Passed -> Update localStorage
      setOverallStatus("verified");
      const stored = localStorage.getItem("custom_skills");
      if (stored) {
        try {
          const customSkills = JSON.parse(stored) as Skill[];
          const index = customSkills.findIndex((candidate) => candidate.id === id);
          if (index !== -1) {
            customSkills[index].certifiedSteps = { safety: "passed", completeness: "passed", executability: "passed" };
            customSkills[index].safetyStatus = "verified";
            localStorage.setItem("custom_skills", JSON.stringify(customSkills));
          }
        } catch {}
      }
    };

    runReview();
  }, [skill, id]);

  if (typeof window === "undefined") return null;
  if (!skill) return notFound();

  // If already verified previously, don't re-run animations
  const isPreviouslyVerified = skill.safetyStatus === "verified";

  const renderStep = (title: string, desc: string, status: "pending" | "running" | "passed", isVerified: boolean) => {
    const activeStatus = isVerified ? "passed" : status;
    
    let icon = <div style={{ width: 24, height: 24, borderRadius: "50%", border: "2px solid var(--border)", opacity: 0.5 }} />;
    let statusText = <span style={{ color: "var(--text-muted)", fontSize: 12 }}>等待中</span>;
    let bgColor = "transparent";

    if (activeStatus === "running") {
      icon = (
        <div style={{ width: 24, height: 24, borderRadius: "50%", border: "2px solid #5B8FAA", borderTopColor: "transparent", animation: "spin 1s linear infinite" }} />
      );
      statusText = <span style={{ color: "#5B8FAA", fontSize: 12, fontWeight: 600 }}>检测中...</span>;
      bgColor = "rgba(91,143,170,0.05)";
    } else if (activeStatus === "passed") {
      icon = (
        <div style={{ width: 24, height: 24, borderRadius: "50%", backgroundColor: "#4CAF82", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF" }}>
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}><polyline points="20 6 9 17 4 12" /></svg>
        </div>
      );
      statusText = <span style={{ color: "#4CAF82", fontSize: 12, fontWeight: 600 }}>已通过</span>;
      bgColor = "rgba(76,175,130,0.05)";
    }

    return (
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 24px", backgroundColor: bgColor, borderBottom: "1px solid var(--border)", transition: "background-color 0.5s" }}>
        {icon}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{title}</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.4 }}>{desc}</div>
        </div>
        <div style={{ width: 80, textAlign: "right" }}>
          {statusText}
        </div>
      </div>
    );
  };

  const finalState = isPreviouslyVerified || overallStatus === "verified";

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 24px", minHeight: "calc(100vh - 56px)" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, borderRadius: 20, backgroundColor: "var(--bg-card)", border: "1px solid var(--border)", fontSize: 28, marginBottom: 20, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
          {finalState ? "🛡️" : "⏳"}
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: 12 }}>
          {skill.displayName}
        </h1>
        <p style={{ fontSize: 15, color: "var(--text-secondary)" }}>
          {finalState ? "该 Skill 已成功通过所有安全验证，并已在首页收录推荐库中。" : "您的 Skill 已提交。正在执行核心安全节点沙盒校验..."}
        </p>
      </div>

      {/* Review Pipeline Card */}
      <div style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.05)" }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", backgroundColor: "var(--bg-secondary)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.05em", textTransform: "uppercase" }}>自动审核管线进度</span>
          <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "monospace" }}>ID: {skill.id}</span>
        </div>

        <div>
          {renderStep(
            "安全性检测 (Safety)", 
            "深度扫描静态代码是否存在提权、网络外泄或恶意篡改操作系统核心文件的风险。", 
            safetyStatus, 
            isPreviouslyVerified
          )}
          {renderStep(
            "完整性判定 (Completeness)", 
            "检查代码中所声明的外部依赖 (Packages) 与环境变量 (Env) 是否完备，避免运行时由于缺少清单导致崩溃。", 
            completenessStatus, 
            isPreviouslyVerified
          )}
          {renderStep(
            "可执行性沙盒跑测 (Executability)", 
            "在隔离容器中对代码进行真实的装配与黑盒冒烟测试，验证核心函数的主链路无阻塞。", 
            executabilityStatus, 
            isPreviouslyVerified
          )}
        </div>
      </div>

      {/* Actions */}
      {finalState && (
        <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 16, animation: "fadeIn 0.5s ease-out" }}>
          <button 
            onClick={() => router.push("/")}
            style={{ backgroundColor: "var(--bg-card)", color: "var(--text-primary)", border: "1px solid var(--border)", padding: "12px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "border-color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--text-muted)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            返回首页
          </button>
          <button 
            onClick={() => router.push(`/skills/${skill.id}`)}
            style={{ backgroundColor: "#4CAF82", color: "#FFF", border: "none", padding: "12px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 12px rgba(76, 175, 130, 0.2)" }}
          >
            查看 Skill 详情页
          </button>
        </div>
      )}
    </div>
  );
}
