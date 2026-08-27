"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  Clock,
  ClipboardList,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Award,
  Calendar,
  User,
  AlertTriangle,
  Info,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  claimProductList,
  claimStats,
  getClaimsByProduct,
  type ClaimProductCode,
  type ClaimType,
  type ClaimProcedure,
} from "@/data/claimIntelligenceData";

interface Props { onOpenInsurance?: () => void; }

const genericClaimProductList = claimProductList.filter((product) => product.code !== "PLI" && product.code !== "RPLI");

export default function ClaimIntelligence({ onOpenInsurance }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<ClaimProductCode>("SB");
  const [selectedClaimType, setSelectedClaimType] = useState<ClaimType | null>(null);
  const [eligibilityValues, setEligibilityValues] = useState<Record<string, any>>({});
  const [eligibilityChecked, setEligibilityChecked] = useState(false);

  const productClaims = useMemo(() => getClaimsByProduct(selectedProduct), [selectedProduct]);
  const currentClaim = useMemo(() => {
    return productClaims.find((c) => c.claimType === selectedClaimType) || productClaims[0];
  }, [productClaims, selectedClaimType]);

  const eligibilityResults = useMemo(() => {
    if (!currentClaim || !eligibilityChecked) return null;
    return currentClaim.eligibilityRules.map((rule) => ({
      field: rule.field,
      label: rule.label,
      result: rule.validation(eligibilityValues[rule.field], eligibilityValues),
    }));
  }, [currentClaim, eligibilityValues, eligibilityChecked]);

  const allValid = eligibilityResults?.every((r) => r.result.valid) ?? false;

  const handleProductChange = (code: ClaimProductCode) => {
    setSelectedProduct(code);
    setSelectedClaimType(null);
    setEligibilityValues({});
    setEligibilityChecked(false);
  };

  const handleClaimTypeChange = (type: ClaimType) => {
    setSelectedClaimType(type);
    setEligibilityValues({});
    setEligibilityChecked(false);
  };

	  return (
	    <div className="min-w-0 max-w-full space-y-4 overflow-x-hidden">
      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-md">
          <ShieldCheck className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Claim Intelligence</h1>
	            <Badge variant="outline" className="text-[10px] py-0">Savings claim preparation</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
	            Savings-account and certificate claim preparation. PLI/RPLI policy cases are in Postal Insurance Intelligence.
          </p>
        </div>
      </header>

			<Card className="border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900 dark:bg-rose-950/20"><div className="flex flex-wrap items-center justify-between gap-2"><div className="min-w-0"><p className="text-xs font-bold text-rose-950 dark:text-rose-100">PLI/RPLI policy claim, maturity, surrender or loan?</p><p className="mt-0.5 text-[10px] leading-4 text-rose-950/75 dark:text-rose-100/75">Use Postal Insurance Intelligence for the separate policy-based case journey and official-source document guidance.</p></div>{onOpenInsurance && <Button type="button" size="sm" className="h-8 shrink-0 text-xs" onClick={onOpenInsurance}>Open Postal Insurance</Button>}</div></Card>

      {/* Non-insurance product selector */}
      <Card className="p-3">
	        <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Select Savings Product</div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1.5">
	          {genericClaimProductList.map((p) => (
            <button
              key={p.code}
              onClick={() => handleProductChange(p.code)}
              className={`p-2 rounded-lg border-2 text-center transition-all ${
                selectedProduct === p.code ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              }`}
            >
              <div className="text-xl mb-0.5">{p.icon}</div>
              <div className="text-[10px] font-bold">{p.code}</div>
            </button>
          ))}
        </div>
      </Card>

      {/* Claim type selector */}
      {productClaims.length > 0 && (
        <Card className="p-3">
          <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Select Claim Type</div>
          <div className="flex gap-2 flex-wrap">
            {productClaims.map((c) => (
              <Button
                key={c.claimType}
                variant={(selectedClaimType || productClaims[0].claimType) === c.claimType ? "default" : "outline"}
                size="sm"
                onClick={() => handleClaimTypeChange(c.claimType)}
                className="text-xs h-8"
              >
                {c.claimTypeLabel}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {currentClaim && (
        <motion.div
          key={currentClaim.productCode + currentClaim.claimType}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Description + Timeline */}
          <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-900">
	          <div className="flex min-w-0 items-start gap-3">
              <div className="h-10 w-10 rounded-lg dak-gradient flex items-center justify-center text-xl flex-shrink-0">
                {currentClaim.productIcon}
              </div>
	            <div className="min-w-0 flex-1">
	              <h3 className="font-bold text-sm">{currentClaim.productName} — {currentClaim.claimTypeLabel}</h3>
	              <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">{currentClaim.description}</p>
	              <div className="mt-2 flex min-w-0 items-start gap-2">
	                <Badge variant="outline" className="h-auto max-w-full whitespace-normal break-words py-0 text-[10px] leading-4 [overflow-wrap:anywhere]">
                    <Clock className="h-2.5 w-2.5 mr-1" /> {currentClaim.timeline}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Eligibility Validation */}
          {currentClaim.eligibilityRules.length > 0 && (
            <Card className="p-4">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Eligibility Validation
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentClaim.eligibilityRules.map((rule) => (
                  <div key={rule.field}>
                    <Label className="text-xs">{rule.label}</Label>
                    {rule.type === "checkbox" ? (
                      <label className="flex items-center gap-2 mt-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={eligibilityValues[rule.field] || false}
                          onChange={(e) => setEligibilityValues((v) => ({ ...v, [rule.field]: e.target.checked }))}
                          className="h-4 w-4"
                        />
                        <span className="text-xs">Yes</span>
                      </label>
                    ) : rule.type === "select" ? (
                      <select
                        value={eligibilityValues[rule.field] || ""}
                        onChange={(e) => setEligibilityValues((v) => ({ ...v, [rule.field]: e.target.value }))}
                        className="w-full mt-1 px-2 py-1.5 rounded-md border border-border bg-background text-sm"
                      >
                        <option value="">Select...</option>
                        {rule.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <Input
                        type={rule.type === "number" ? "number" : "date"}
                        placeholder={rule.placeholder}
                        value={eligibilityValues[rule.field] || ""}
                        onChange={(e) => setEligibilityValues((v) => ({ ...v, [rule.field]: e.target.value }))}
                        className="mt-1 h-9 text-sm"
                      />
                    )}
                  </div>
                ))}
              </div>
              <Button
                className="w-full mt-3"
                size="sm"
                onClick={() => setEligibilityChecked(true)}
              >
                <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> Validate Eligibility
              </Button>

              {eligibilityResults && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 space-y-1.5"
                >
                  {eligibilityResults.map((r) => (
                    <div
                      key={r.field}
                      className={`flex items-start gap-2 p-2 rounded-md border text-xs ${
                        r.result.valid
                          ? "border-green-300 bg-green-50/50 dark:bg-green-950/20"
                          : "border-red-300 bg-red-50/50 dark:bg-red-950/20"
                      }`}
                    >
                      {r.result.valid ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-semibold">{r.label}:</span>{" "}
                        <span className={r.result.valid ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"}>
                          {r.result.message}
                        </span>
                      </div>
                    </div>
                  ))}
	                  <div className={`p-3 rounded-md border-2 mt-2 ${
	                    allValid ? "border-green-400 bg-green-50 dark:bg-green-950/30" : "border-red-400 bg-red-50 dark:bg-red-950/30"
	                  }`}>
	                    <div className="flex items-center gap-2">
	                      {allValid ? (
	                        <><CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" /><span className="text-sm font-bold text-green-700 dark:text-green-300">Details complete for official review</span></>
	                      ) : (
	                        <><XCircle className="h-5 w-5 shrink-0 text-red-600" /><span className="text-sm font-bold text-red-700 dark:text-red-300">More details required for official review</span></>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </Card>
          )}

          {/* Required Documents */}
          <Card className="p-4">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" /> Required Documents
            </h3>
            <div className="space-y-1.5">
              {currentClaim.documents.map((doc, i) => (
                <div key={i} className="flex items-start gap-2 p-2 rounded-md border border-border bg-card">
                  <FileText className={`h-4 w-4 flex-shrink-0 mt-0.5 ${doc.required ? "text-primary" : "text-muted-foreground"}`} />
                  <div className="flex-1">
                    <div className="text-xs font-medium">{doc.name}</div>
                    {doc.notes && <div className="text-[10px] text-muted-foreground mt-0.5">{doc.notes}</div>}
                  </div>
                  <Badge variant={doc.required ? "default" : "outline"} className="text-[9px] py-0">
                    {doc.required ? "Required" : "Optional"}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Claim Process */}
          <Card className="p-4">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-primary" /> Claim Process ({currentClaim.process.length} steps)
            </h3>
            <div className="space-y-2">
              {currentClaim.process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-3 p-2.5 rounded-md border border-border"
                >
                  <div className="h-7 w-7 rounded-full dak-gradient flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold">{step.title}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{step.description}</div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <Badge variant="outline" className="text-[9px] py-0">
                        <Clock className="h-2.5 w-2.5 mr-0.5" /> {step.duration}
                      </Badge>
                      <Badge variant="outline" className="text-[9px] py-0">
                        <User className="h-2.5 w-2.5 mr-0.5" /> {step.responsible}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Forms + Related Circulars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-primary" /> Forms Required
              </h3>
              {currentClaim.forms.length > 0 ? (
                <div className="space-y-1.5">
                  {currentClaim.forms.map((form, i) => (
                    <div key={i} className="p-2 rounded-md border border-border bg-card">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-[9px] py-0 font-mono">{form.formNumber}</Badge>
                        <span className="text-xs font-medium">{form.formName}</span>
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">{form.purpose}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">📍 {form.where}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">No specific forms required for this claim type.</p>
              )}
            </Card>

            <Card className="p-4">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" /> Related Circulars
              </h3>
              {currentClaim.relatedCirculars.length > 0 ? (
                <div className="space-y-1.5">
                  {currentClaim.relatedCirculars.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-md border border-border bg-card">
                      <Badge variant="outline" className="text-[9px] py-0 font-mono">{c.circularNo}</Badge>
                      <span className="text-xs">{c.title}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">No specific circulars for this claim type.</p>
              )}
            </Card>
          </div>

          {/* Important Notes */}
          {currentClaim.notes && currentClaim.notes.length > 0 && (
            <Card className="p-4 bg-amber-50/50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-900">
              <h3 className="font-bold text-sm mb-2 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" /> Important Notes
              </h3>
              <div className="space-y-1">
                {currentClaim.notes.map((note, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs">
                    <ChevronRight className="h-3 w-3 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
}
