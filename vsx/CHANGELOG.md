# Changelog

## 0.2.0

### Fixed

- The language server now sends an explicit response to shutdown requests,
  so **Restart language server** can complete without timing out.
- Updated the bundled Go runtime and text processing library to fix security
  issues, including a [possible hang on invalid UTF-8](https://pkg.go.dev/vuln/GO-2026-5970).

### Changed

- Updated the VS Code language client to 12, HCL to 2.26.0 and cty to 1.20.1.
  The extension still supports VS Code 1.106.1 and later.
- Building from source now requires Go 1.26 or later and Node.js 24.5 or
  later. The extension includes the language server for your platform.

## 0.1.0

The extension is now a client for the `hclschema lsp` language server rather
than a wrapper that shells out to the CLI on every keystroke.

### Added

- **Completion** of the attributes and blocks the schema declares, and of an
  attribute's permitted values when it has an `enum`.
- **Hover** documentation built from the schema's `description`, type, bounds
  and default.
- **Go to definition** from a use in an instance to its declaration in the
  schema document.
- **Document outline** (`documentSymbol`).
- Settings `hclSchema.strict`, `hclSchema.offline` and `hclSchema.cacheDir`.
- Commands **Restart language server** and **Show output**.

### Fixed

- **Unsaved edits are now validated.** Validation previously ran against the
  file on disk, so diagnostics lagged behind the buffer until you saved.

### Changed

- The VSIX is published per platform, so a download carries one binary instead
  of all six: under 4 MB, down from 38 MB. Alpine and 32-bit ARM are covered
  too, since per-platform publishing has no universal package to fall back on.
- Activation waits for an HCL file or a workspace containing a `*.schema.hcl`
  rather than firing on startup.

## 0.0.2

- Bundled the CLI for several platforms.

## 0.0.1

- Initial release: diagnostics for HCL files with a `__schema` attribute.
