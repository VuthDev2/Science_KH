import React, { useState, useEffect } from "react";
import { X, RotateCcw, Delete, Calculator, Equal } from "lucide-react";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSelection, triggerHapticLight } from "@/lib/native-mobile";

interface ExamCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExamCalculatorModal: React.FC<ExamCalculatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [display, setDisplay] = useState<string>("0");
  const [expression, setExpression] = useState<string>("");
  const [isRad, setIsRad] = useState<boolean>(false); // default Degree
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key >= "0" && e.key <= "9") {
        inputDigit(e.key);
      } else if (e.key === ".") {
        inputDot();
      } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
        inputOp(e.key);
      } else if (e.key === "Enter" || e.key === "=") {
        evaluateExpression();
      } else if (e.key === "Backspace") {
        handleBackspace();
      } else if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, display, expression, isRad]);

  if (!isOpen) return null;

  const playClick = () => {
    try {
      sounds.playPop();
      triggerHapticLight();
    } catch {}
  };

  const playCalc = () => {
    try {
      sounds.playFormulaSynthesizer();
      triggerHapticSelection();
    } catch {}
  };

  const inputDigit = (d: string) => {
    playClick();
    if (display === "0" || display === "Error") {
      setDisplay(d);
    } else {
      setDisplay(display + d);
    }
  };

  const inputDot = () => {
    playClick();
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const clearAll = () => {
    playClick();
    setDisplay("0");
    setExpression("");
  };

  const handleBackspace = () => {
    playClick();
    if (display.length <= 1 || display === "Error") {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const inputOp = (op: string) => {
    playClick();
    setExpression((expression ? expression + " " : "") + display + " " + op);
    setDisplay("0");
  };

  const inputFunction = (fnName: string) => {
    playClick();
    try {
      const val = parseFloat(display);
      if (isNaN(val)) return;
      let res = 0;
      switch (fnName) {
        case "sin": {
          const angle = isRad ? val : (val * Math.PI) / 180;
          res = Math.sin(angle);
          break;
        }
        case "cos": {
          const angle = isRad ? val : (val * Math.PI) / 180;
          res = Math.cos(angle);
          break;
        }
        case "tan": {
          const angle = isRad ? val : (val * Math.PI) / 180;
          res = Math.tan(angle);
          break;
        }
        case "sqrt":
          if (val < 0) throw new Error("Invalid");
          res = Math.sqrt(val);
          break;
        case "sqr":
          res = Math.pow(val, 2);
          break;
        case "cube":
          res = Math.pow(val, 3);
          break;
        case "log":
          if (val <= 0) throw new Error("Invalid");
          res = Math.log10(val);
          break;
        case "ln":
          if (val <= 0) throw new Error("Invalid");
          res = Math.log(val);
          break;
        case "reciprocal":
          if (val === 0) throw new Error("Div 0");
          res = 1 / val;
          break;
        case "neg":
          res = -val;
          break;
        case "percent":
          res = val / 100;
          break;
        default:
          return;
      }
      const rounded = Number(res.toFixed(8)).toString();
      setDisplay(rounded);
      setHistory((prev) => [`${fnName}(${val}) = ${rounded}`, ...prev.slice(0, 4)]);
    } catch {
      setDisplay("Error");
    }
  };

  const inputConstant = (c: "pi" | "e") => {
    playClick();
    if (c === "pi") {
      setDisplay(Number(Math.PI.toFixed(8)).toString());
    } else {
      setDisplay(Number(Math.E.toFixed(8)).toString());
    }
  };

  const evaluateExpression = () => {
    playCalc();
    const fullExpr = (expression ? expression + " " : "") + display;
    try {
      // Safe sanitizer: only allow digits, arithmetic symbols, spaces, parentheses, decimal points
      const sanitized = fullExpr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/[^0-9+\-*/(). ]/g, "");
      
      // Token evaluation
      const fn = new Function(`"use strict"; return (${sanitized})`);
      const result = fn();
      if (typeof result !== "number" || !isFinite(result)) {
        setDisplay("Error");
      } else {
        const formatted = Number(result.toFixed(8)).toString();
        setHistory((prev) => [`${fullExpr} = ${formatted}`, ...prev.slice(0, 4)]);
        setDisplay(formatted);
        setExpression("");
      }
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                ម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រ
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Scientific Calculator for MoEYS Bac II
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsRad(!isRad)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors ${
                isRad
                  ? "bg-emerald-500 text-white border-emerald-600"
                  : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
              }`}
            >
              {isRad ? "RAD" : "DEG"}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Display Screen */}
        <div className="p-4 bg-slate-900 text-right font-mono flex flex-col justify-end min-h-[105px]">
          <div className="text-xs text-slate-400 h-5 overflow-hidden text-ellipsis whitespace-nowrap">
            {expression || (history[0] ? history[0] : "")}
          </div>
          <div className="text-3xl sm:text-4xl font-bold tracking-tight text-emerald-400 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
            {display}
          </div>
        </div>

        {/* Keypad Grid */}
        <div className="p-4 bg-slate-50 grid grid-cols-5 gap-2 select-none">
          {/* Scientific Row 1 */}
          <button
            onClick={() => inputFunction("sin")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            sin
          </button>
          <button
            onClick={() => inputFunction("cos")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            cos
          </button>
          <button
            onClick={() => inputFunction("tan")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            tan
          </button>
          <button
            onClick={() => inputConstant("pi")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            π
          </button>
          <button
            onClick={() => inputConstant("e")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            e
          </button>

          {/* Scientific Row 2 */}
          <button
            onClick={() => inputFunction("sqrt")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            √x
          </button>
          <button
            onClick={() => inputFunction("sqr")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            x²
          </button>
          <button
            onClick={() => inputFunction("cube")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            x³
          </button>
          <button
            onClick={() => inputFunction("log")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            log
          </button>
          <button
            onClick={() => inputFunction("ln")}
            className="py-2.5 text-xs font-semibold bg-white text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 transition"
          >
            ln
          </button>

          {/* Standard Row 1 */}
          <button
            onClick={clearAll}
            className="py-3 text-xs font-bold bg-rose-50 text-rose-600 rounded-xl border border-rose-200 shadow-sm hover:bg-rose-100 active:scale-95 transition"
          >
            AC
          </button>
          <button
            onClick={handleBackspace}
            className="py-3 flex items-center justify-center text-xs font-bold bg-amber-50 text-amber-700 rounded-xl border border-amber-200 shadow-sm hover:bg-amber-100 active:scale-95 transition"
          >
            <Delete className="w-4 h-4" />
          </button>
          <button
            onClick={() => inputFunction("percent")}
            className="py-3 text-xs font-semibold bg-slate-100 text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-200 active:scale-95 transition"
          >
            %
          </button>
          <button
            onClick={() => inputOp("÷")}
            className="py-3 text-base font-bold bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 shadow-sm hover:bg-emerald-100 active:scale-95 transition"
          >
            ÷
          </button>
          <button
            onClick={() => inputOp("×")}
            className="py-3 text-base font-bold bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 shadow-sm hover:bg-emerald-100 active:scale-95 transition"
          >
            ×
          </button>

          {/* Standard Row 2 */}
          <button
            onClick={() => inputDigit("7")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            7
          </button>
          <button
            onClick={() => inputDigit("8")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            8
          </button>
          <button
            onClick={() => inputDigit("9")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            9
          </button>
          <button
            onClick={() => inputOp("-")}
            className="py-3 text-base font-bold bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 shadow-sm hover:bg-emerald-100 active:scale-95 transition"
          >
            -
          </button>
          <button
            onClick={() => inputFunction("reciprocal")}
            className="py-3 text-xs font-semibold bg-slate-100 text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-200 active:scale-95 transition"
          >
            1/x
          </button>

          {/* Standard Row 3 */}
          <button
            onClick={() => inputDigit("4")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            4
          </button>
          <button
            onClick={() => inputDigit("5")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            5
          </button>
          <button
            onClick={() => inputDigit("6")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            6
          </button>
          <button
            onClick={() => inputOp("+")}
            className="py-3 text-base font-bold bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 shadow-sm hover:bg-emerald-100 active:scale-95 transition"
          >
            +
          </button>
          <button
            onClick={() => inputFunction("neg")}
            className="py-3 text-xs font-semibold bg-slate-100 text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-200 active:scale-95 transition"
          >
            ±
          </button>

          {/* Standard Row 4 */}
          <button
            onClick={() => inputDigit("1")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            1
          </button>
          <button
            onClick={() => inputDigit("2")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            2
          </button>
          <button
            onClick={() => inputDigit("3")}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            3
          </button>
          <button
            onClick={evaluateExpression}
            className="col-span-2 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-md border-b-[4px] border-emerald-700 active:border-b-0 active:translate-y-1 transition flex items-center justify-center gap-1"
          >
            <Equal className="w-5 h-5" />
            គណនា
          </button>

          {/* Standard Row 5 */}
          <button
            onClick={() => inputDigit("0")}
            className="col-span-2 py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            0
          </button>
          <button
            onClick={inputDot}
            className="py-3 text-base font-bold bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-100 active:scale-95 transition"
          >
            .
          </button>
          <button
            onClick={() => {
              playClick();
              setDisplay((display === "0" ? "" : display) + "(");
            }}
            className="py-3 text-sm font-bold bg-slate-100 text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-200 active:scale-95 transition"
          >
            (
          </button>
          <button
            onClick={() => {
              playClick();
              setDisplay((display === "0" ? "" : display) + ")");
            }}
            className="py-3 text-sm font-bold bg-slate-100 text-slate-700 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-200 active:scale-95 transition"
          >
            )
          </button>
        </div>
      </div>
    </div>
  );
};
