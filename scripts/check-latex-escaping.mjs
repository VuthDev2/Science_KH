import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import ts from "typescript";

const sourceRoot = path.resolve("src");
const latexCommands = [
  "arccos", "arcsin", "arctan", "begin", "binom", "cdot", "cdotp", "cdots",
  "cfrac", "cosh", "Delta", "delta", "dfrac", "epsilon", "equiv", "exists",
  "forall", "frac", "gamma", "Gamma", "geq", "gets", "hspace", "infty",
  "implies", "int", "kappa", "lambda", "Lambda", "leftarrow", "left", "leq",
  "liminf", "limsup", "lim", "ln", "log", "mapsto", "mathbb", "mathcal",
  "mathbf", "mathrm", "neq", "nabla", "notin", "omega", "Omega", "operatorname",
  "overbrace", "overline", "overrightarrow", "partial", "parallel", "perp",
  "propto", "rightarrow", "rightleftharpoons", "Sigma", "sigma", "sqrt", "sum",
  "textbf", "textit", "textnormal", "text", "therefore", "times", "underbrace",
  "underline", "varepsilon", "varphi", "widehat", "widetilde", "alpha", "approx",
  "arccot", "bar", "beta", "boxed", "cancel", "chi", "circ", "color", "cos",
  "cot", "csc", "det", "div", "dot", "dots", "emptyset", "eta", "ge", "hat",
  "hbar", "le", "max", "min", "mu", "not", "nu", "over", "phi", "pi", "pm",
  "prod", "psi", "quad", "qquad", "rho", "right", "sin", "tan", "tau", "theta",
  "tilde", "to", "vec", "xi", "zeta", "angle", "degree", "ell", "exp", "ln",
  "Omega", "Phi", "Pi", "Psi", "Theta", "Upsilon", "Xi", "Zeta",
].sort((a, b) => b.length - a.length);
const unescapedLatex = new RegExp(
  String.raw`(?<!\\)\\(?:${latexCommands.join("|")})(?![A-Za-z])|(?<!\\)\\[%_!,;:]`,
  "g",
);
const literalKinds = new Set([
  ts.SyntaxKind.StringLiteral,
  ts.SyntaxKind.NoSubstitutionTemplateLiteral,
  ts.SyntaxKind.TemplateHead,
  ts.SyntaxKind.TemplateMiddle,
  ts.SyntaxKind.TemplateTail,
]);

async function getSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await getSourceFiles(entryPath)));
    } else if (/\.(?:ts|tsx)$/.test(entry.name) && !entry.name.endsWith(".d.ts")) {
      files.push(entryPath);
    }
  }

  return files;
}

function isRawTemplate(node) {
  let parent = node.parent;
  if (parent?.kind === ts.SyntaxKind.TemplateExpression) parent = parent.parent;
  return (
    parent?.kind === ts.SyntaxKind.TaggedTemplateExpression &&
    parent.tag.getText() === "String.raw"
  );
}

const shouldFix = process.argv.includes("--fix");
let hasErrors = false;
let fixedCount = 0;

for (const filePath of await getSourceFiles(sourceRoot)) {
  const source = await readFile(filePath, "utf8");
  const sourceFile = ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const positionsToFix = [];

  function visit(node) {
    if (literalKinds.has(node.kind) && !isRawTemplate(node)) {
      const rawLiteral = node.getText(sourceFile);
      for (const match of rawLiteral.matchAll(unescapedLatex)) {
        const position = node.getStart(sourceFile) + match.index;
        positionsToFix.push(position);
        const { line } = sourceFile.getLineAndCharacterOfPosition(position);
        console.error(
          `${path.relative(process.cwd(), filePath)}:${line + 1}: unescaped LaTeX token ${match[0]}`,
        );
        hasErrors = true;
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  if (shouldFix && positionsToFix.length > 0) {
    let updatedSource = source;
    for (const position of positionsToFix.sort((a, b) => b - a)) {
      updatedSource = `${updatedSource.slice(0, position)}\\${updatedSource.slice(position)}`;
    }
    await writeFile(filePath, updatedSource);
    fixedCount += positionsToFix.length;
  }
}

if (shouldFix) {
  console.log(`Escaped ${fixedCount} unescaped LaTeX token(s).`);
} else if (hasErrors) {
  console.error("Escape LaTeX backslashes in TypeScript strings (for example, use \\\\frac).");
  process.exitCode = 1;
}
