"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Pixellobster from "@/components/Pixellobster";
import { SKILLS } from "@/lib/mock-data";

export default function LobsterComboCard() {
  const [hovered, setHovered] = useState(false);
  const skill = SKILLS.find((s) => s.id === "s-lobster")!;
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt calculations
  const x = useMotionValue(0.5); // 0 to 1
  const y = useMotionValue(0.5); // 0 to 1
  
  // Spring physics for smooth return
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  // Map mouse position to rotation (max 6 degrees tilt)
  const rotateX = useTransform(mouseYSpring, [0, 1], [6, -6]);
  const rotateY = useTransform(mouseXSpring, [0, 1], [-6, 6]);

  // Calculate foil sweep background position
  const backgroundX = useTransform(mouseXSpring, [0, 1], ["0%", "100%"]);
  const backgroundY = useTransform(mouseYSpring, [0, 1], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <Link href={`/skills/${skill.id}`} style={{ perspective: 1000, display: "block", height: "100%" }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: hovered ? rotateX : 0,
          rotateY: hovered ? rotateY : 0,
          scale: hovered ? 1.02 : 1,
          width: "100%",
          height: "100%",
          backgroundColor: "var(--bg-card)",
          border: hovered ? "1px solid rgba(76, 175, 130, 0.4)" : "1px solid var(--border)",
          borderRadius: 10,
          padding: "18px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          overflow: "hidden",
          boxShadow: hovered ? "0 12px 30px -10px rgba(76, 175, 130, 0.25)" : "none",
          transformStyle: "preserve-3d",
          position: "relative",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="group cursor-pointer"
      >
        {/* Animated flow edge light (conic gradient) */}
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              top: "-50%", left: "-50%", right: "-50%", bottom: "-50%",
              zIndex: 0,
              background: "conic-gradient(from 0deg, transparent 0%, rgba(76, 175, 130, 0.1) 20%, rgba(76, 175, 130, 0.8) 50%, rgba(76, 175, 130, 0.1) 80%, transparent 100%)",
              animation: "spin 4s linear infinite",
              pointerEvents: "none",
            }}
          />
        )}
        {/* Inner Card mask to hide spinning gradient everywhere except the 1px border area */}
        <div style={{
          position: "absolute",
          top: 1, left: 1, right: 1, bottom: 1,
          backgroundColor: "var(--bg-card)",
          borderRadius: 9,
          zIndex: 0,
          pointerEvents: "none"
        }} />

        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>

        {/* Tech Corner Crosshairs */}
        <div style={{ position: "absolute", top: 8, left: 8, width: 6, height: 6, borderTop: "2px solid rgba(76,175,130,0.3)", borderLeft: "2px solid rgba(76,175,130,0.3)" }} />
        <div style={{ position: "absolute", top: 8, right: 8, width: 6, height: 6, borderTop: "2px solid rgba(76,175,130,0.3)", borderRight: "2px solid rgba(76,175,130,0.3)" }} />
        <div style={{ position: "absolute", bottom: 8, left: 8, width: 6, height: 6, borderBottom: "2px solid rgba(76,175,130,0.3)", borderLeft: "2px solid rgba(76,175,130,0.3)" }} />
        <div style={{ position: "absolute", bottom: 8, right: 8, width: 6, height: 6, borderBottom: "2px solid rgba(76,175,130,0.3)", borderRight: "2px solid rgba(76,175,130,0.3)" }} />

        {/* Dynamic Background Glow */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          pointerEvents: "none",
          backgroundImage: "radial-gradient(circle at 80% -20%, rgba(76, 175, 130, 0.1) 0%, transparent 60%)",
          zIndex: 0,
        }} />

        {/* Tech Grid Pattern (Very subtle overlay) */}
        <div style={{
            position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", zIndex: 0,
            opacity: hovered ? 0.04 : 0.015, transition: "opacity 0.3s",
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "16px 16px"
        }} />

        {/* Holographic Foil Sweep */}
        <motion.div
          style={{
            position: "absolute",
            top: "-150%", left: "-150%", width: "300%", height: "300%", pointerEvents: "none", zIndex: 0,
            backgroundImage: "linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.03) 55%, transparent 60%)",
            opacity: hovered ? 1 : 0,
            x: backgroundX, y: backgroundY,
            mixBlendMode: "overlay"
          }}
        />

        {/* Lifted content container to preserve 3D parralax feel */}
        <div style={{ position: "relative", zIndex: 1, flex: 1, minWidth: 0, display: "flex", flexDirection: "column", transform: "translateZ(30px)" }}>
          
          {/* Top row: Badges */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 4 }}>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 4,
                  fontSize: 10, fontWeight: 600, color: "#4CAF82",
                  backgroundColor: "rgba(76,175,130,0.12)", padding: "2px 7px",
                  borderRadius: 20, flexShrink: 0, letterSpacing: "0.01em",
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: "#4CAF82", display: "inline-block" }} />
                  官方特选
                </span>
              </div>
              <span style={{ fontSize: 10, color: "var(--text-muted)" }}>v{skill.version}</span>
            </div>
            {/* The signature Lobster Icon */}
            <motion.div 
              animate={hovered ? { y: [-2, 2, -2] } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Pixellobster width={28} height={28} />
            </motion.div>
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: hovered ? "#4CAF82" : "var(--text-primary)",
              lineHeight: 1.4,
              letterSpacing: "-0.01em",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              transition: "color 0.2s"
            }}
          >
            {skill.displayName}
          </h3>

          <div style={{ marginTop: 5, marginBottom: 10 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", fontSize: 10, fontWeight: 600,
              color: "#4CAF82", backgroundColor: "rgba(76,175,130,0.1)",
              padding: "1px 6px", borderRadius: 4, letterSpacing: "0.01em", flexShrink: 0,
            }}>
              龙虾组合拳
            </span>
          </div>

          <p
            style={{
              fontSize: 13,
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              flex: 1,
            }}
          >
            {skill.description}
          </p>

          {/* Combo Recipe / Powered By */}
          {skill.comboRecipe && skill.comboRecipe.length > 0 && (
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6, zIndex: 2 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.02em" }}>搭载技能 POWERED BY</span>
              <div style={{ display: "flex", gap: 6, flexWrap: "nowrap", overflow: "hidden" }}>
                {skill.comboRecipe.slice(0, 2).map((recipe) => {
                  const subSkill = SKILLS.find(s => s.id === recipe.skillId);
                  if (!subSkill) return null;
                  
                  return (
                    <Link 
                      href={`/skills/${subSkill.id}`} 
                      key={subSkill.id}
                      onClick={(e) => e.stopPropagation()}
                      style={{ textDecoration: "none", flexShrink: 0, maxWidth: "140px" }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05, borderColor: "rgba(76,175,130,0.6)", backgroundColor: "rgba(76,175,130,0.08)", boxShadow: "0 0 8px rgba(76,175,130,0.2)" }}
                        style={{
                          display: "flex", alignItems: "center", gap: 6,
                          backgroundColor: "var(--bg-card)", border: "1px solid var(--border-light)",
                          padding: "4px 8px", borderRadius: 6, transition: "all 0.2s"
                        }}
                      >
                        {subSkill.authorAvatar ? (
                          <span style={{ fontSize: 12, flexShrink: 0 }}>{subSkill.authorAvatar}</span>
                        ) : (
                          <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "var(--accent-dim)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: "bold", flexShrink: 0 }}>
                            {subSkill.displayName.charAt(0)}
                          </div>
                        )}
                        <span style={{ fontSize: 11, fontWeight: 500, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {subSkill.displayName}
                        </span>
                      </motion.div>
                    </Link>
                  );
                })}
                
                {/* +N Indicator for overflow */}
                {skill.comboRecipe.length > 2 && (
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)",
                    padding: "0 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, color: "var(--text-muted)",
                    flexShrink: 0,
                  }}>
                    +{skill.comboRecipe.length - 2}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          {skill.tags.length > 0 && (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 10 }}>
              {skill.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 11,
                    color: "rgba(76,175,130,0.8)",
                    backgroundColor: "rgba(76,175,130,0.05)",
                    padding: "2px 7px",
                    borderRadius: 4,
                    border: "1px solid rgba(76,175,130,0.2)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              borderTop: "1px solid var(--border-light)",
              paddingTop: 10,
              marginTop: 10,
              gap: 10,
            }}
          >
            <span style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 3 }}>
              <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {skill.installs.toLocaleString()}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
