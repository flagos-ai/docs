# Backend specialization

FlagTree keeps one shared trunk and lets each backend contribute only the differences it needs. Backend-specific code lives in `third_party/<backend>/spec/` for Python and `third_party/<backend>/spec_cpp/` for C++. The trunk is not allowed to carry a backend's implementation, nor to branch on the backend before specializing, unless the file already had a backend selection before the specialization migration.

The purpose is to consolidate how backends are integrated, keep their overrides reviewable, and let a backend reuse the shared code, follow Triton version upgrades, and avoid edit-pattern mistakes.

## Setup

Python specialization is wired through `python/triton/_flagtree_spec.py`. Every backend links its own spec directory into the trunk and commits the link:

```shell
cd python/triton/spec/
ln -s ../../../third_party/<backend>/spec/ <backend>
git add <backend>
```

The installed package selects the backend, so the same trunk serves every target.

## Python specialization

| Mechanism | What it does | Where the backend code lives |
|---|---|---|
| `spec_path` | hijacks `__path__` in a directory's `__init__.py`, so a same-named module resolves from the backend path first and falls back to the trunk | `third_party/<backend>/spec/triton/<same path>` |
| `spec_call` | calls a backend-provided function from the trunk, used to change a module's exported symbols or to redirect part of an existing function | `third_party/<backend>/spec/triton/__init__.py` |
| `spec_func` | returns a new or redefined function for the trunk to bind | `third_party/<backend>/spec/triton/<module>.py` |

Rules that come with these mechanisms:

- Only the delta belongs in the spec tree. Do not add files that are identical to the trunk or fully covered by it, and do not add `__init__.py` for a directory that only needs `spec_path`.
- Do not hijack `__path__` in a parent and a child directory at the same time: the child's trunk code would be shadowed by the specialized parent. Either merge the parent-level change into the trunk, or hijack only the parent and implement the whole subtree in the backend.
- `python/triton/` and `python/triton/experimental/` must not hijack the path. Where a file under those roots needs a change, use `spec_call` or `spec_func` instead.
- When `spec_call` extends a module's exported symbols, place the call after all imports and before `__all__`.
- `spec_func` is the fallback for files under `python/triton/` itself, such as `python/triton/_utils.py`, which cannot be replaced as a whole.

## C++ specialization

| Target | Interface | Trunk change |
|---|---|---|
| Whole `.td` file | `flagtree_spec_td_set` in the target's `CMakeLists.txt` | replace `set(LLVM_TARGET_DEFINITIONS ...)` with the interface call |
| Whole `.h` / `.hpp` header | `flagtree_include_directories` from `cmake/FlagTreeOptions.cmake` | none |
| Whole `.c` / `.cc` / `.cpp` / `.cxx` source | `flagtree_apply_backend_source_overrides` from `cmake/FlagTreeBackendSpec.cmake` | none |
| Whole `.h` / `.cc` file under `python/src/` | `flagtree_python_src_path_set` from `cmake/FlagTreeOptions.cmake` | none |

Backend sources go under `third_party/<backend>/spec_cpp/` at the same path as the trunk file they replace, and the build reports the overrides it applied:

```shell
-- =====================================
-- flagtree backend cmake specialization
-- SPEC: lib/Conversion/TritonGPUToLLVM/FuncOpToLLVM.cpp -> TritonGPUToLLVM
-- SPEC: lib/Dialect/TritonGPU/IR/Ops.cpp -> TritonGPUIR
-- =====================================
```

## What validation requires

A specialization item counts as done when the backend's build and regression results pass; the presence of the mechanism is not evidence by itself. A shared change that touches a component a backend overrides still requires reviewing that backend's implementation, and documented per-backend exceptions remain in force.
