"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { roleProfiles, type UserRole } from "@/data/dakOSData";

interface Props {
  open: boolean;
  currentRole: UserRole;
  onSelect: (r: UserRole) => void;
  onClose: () => void;
}

export default function RoleSwitcher({ open, currentRole, onSelect, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute right-0 top-full mt-2 w-80 max-w-[calc(100vw-1rem)] bg-card border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-3 border-b border-border">
              <div className="font-bold text-sm">Switch Role</div>
              <div className="text-xs text-muted-foreground">Experience DAK OS as a different user</div>
            </div>
            <div className="p-1.5">
              {roleProfiles.map((role) => {
                const isSelected = currentRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => onSelect(role.id)}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-lg text-left transition-colors ${
                      isSelected ? "bg-primary/10" : "hover:bg-muted"
                    }`}
                  >
                    <div
                      className="h-9 w-9 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: `${role.accentColor}20` }}
                    >
                      {role.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm">{role.label}</span>
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-primary" />
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">{role.tagline}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">
                        {role.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="p-2 border-t border-border text-[10px] text-muted-foreground text-center">
              Role switch is for demo purposes · Production: RBAC enforced server-side
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
