// Oxlint JS plugin: identifier naming. Oxlint has no built-in naming-convention
// rule, and @typescript-eslint/naming-convention needs type info, which Oxlint
// cannot provide.
// shortcut: declarations only (not properties or parameters, so API field names
// never trip it). Upgrade if property naming ever needs enforcing.

// leading underscores allowed: `_` and `_unused` are the unused-variable convention
const CAMEL_CASE = /^_*(?:[a-z][a-zA-Z0-9]*)?$/u;
const PASCAL_CASE = /^[A-Z][a-zA-Z0-9]*$/u;
const UPPER_SNAKE_CASE = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/u;

const isOneOf = (name, patterns) =>
  patterns.some((pattern) => pattern.test(name));

const rule = {
  create(context) {
    const check = (id, kind, expected, patterns) => {
      if (id?.type === "Identifier" && !isOneOf(id.name, patterns)) {
        context.report({
          data: { expected, kind, name: id.name },
          messageId: "badName",
          node: id,
        });
      }
    };

    return {
      ClassDeclaration: (node) =>
        check(node.id, "Class", "PascalCase", [PASCAL_CASE]),
      FunctionDeclaration: (node) =>
        check(node.id, "Function", "camelCase or PascalCase", [
          CAMEL_CASE,
          PASCAL_CASE,
        ]),
      TSEnumDeclaration: (node) =>
        check(node.id, "Enum", "PascalCase", [PASCAL_CASE]),
      TSInterfaceDeclaration: (node) =>
        check(node.id, "Interface", "PascalCase", [PASCAL_CASE]),
      TSTypeAliasDeclaration: (node) =>
        check(node.id, "Type", "PascalCase", [PASCAL_CASE]),
      VariableDeclarator: (node) =>
        check(
          node.id,
          "Variable",
          "camelCase, PascalCase (components) or UPPER_SNAKE_CASE (constants)",
          [CAMEL_CASE, PASCAL_CASE, UPPER_SNAKE_CASE]
        ),
    };
  },
  meta: {
    messages: { badName: "{{kind}} '{{name}}' must be {{expected}}." },
  },
};

export default { meta: { name: "naming" }, rules: { convention: rule } };
