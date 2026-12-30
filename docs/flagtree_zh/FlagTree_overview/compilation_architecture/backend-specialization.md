# 后端特化

FlagTree 保持一套共享主干，各后端只提交自己需要的差异。后端特有代码放在 `third_party/<backend>/spec/`（Python）与 `third_party/<backend>/spec_cpp/`（C++）。主干代码原则上既不允许直接出现某后端的特化实现，也不允许在特化前对后端做选择判断，除非该文件在特化迁移之前就已经有后端选择逻辑。

这样做的目的是整合后端接入范式、让后端特化实现可审阅，并使后端能够复用公共代码、跟进 Triton 版本升级、避免编辑模式出错。

## 接入方式

Python 侧的特化通过 `python/triton/_flagtree_spec.py` 接入。每个后端都需要在主干中建立指向自身特化目录的软链接并提交：

```shell
cd python/triton/spec/
ln -s ../../../third_party/<backend>/spec/ <backend>
git add <backend>
```

安装包时选定后端，同一套主干即可服务所有目标。

## Python 代码特化

| 机制 | 作用 | 后端代码位置 |
|---|---|---|
| `spec_path` | 在目录的 `__init__.py` 中劫持 `__path__`，同名模块优先在后端特化路径查找，不存在时才使用主干 | `third_party/<backend>/spec/triton/<同路径>` |
| `spec_call` | 由主干调用后端提供的函数，常用于修改模块导出符号或改写既有函数的一部分实现 | `third_party/<backend>/spec/triton/__init__.py` |
| `spec_func` | 返回后端新增或修改的函数定义，由主干绑定 | `third_party/<backend>/spec/triton/<module>.py` |

使用这些机制时需遵守：

- 特化目录里只放差异：不要添加与主干完全相同或功能已被主干覆盖的文件，只为 `spec_path` 服务的目录也不必添加 `__init__.py`。
- 不要在父子目录同时劫持 `__path__`，否则子目录的主干代码会被特化的父目录屏蔽。此时要么把父目录的改动合入主干，要么只劫持父目录并在后端完整实现整棵子目录。
- `python/triton/` 与 `python/triton/experimental/` 不允许劫持路径。这两个根目录下的文件如有特化需求，改用 `spec_call` 或 `spec_func`。
- 用 `spec_call` 修改模块导出符号时，调用应放在所有 import 之后、`__all__` 之前。
- `python/triton/` 下的文件（例如 `python/triton/_utils.py`）无法整文件替换，使用 `spec_func` 是它们的回退方案。

## C++ 代码特化

| 目标 | 接口 | 主干改动 |
|---|---|---|
| 整个 `.td` 文件 | 目标目录 `CMakeLists.txt` 中的 `flagtree_spec_td_set` | 把 `set(LLVM_TARGET_DEFINITIONS ...)` 换成接口调用 |
| 整个 `.h` / `.hpp` 头文件 | `cmake/FlagTreeOptions.cmake` 中的 `flagtree_include_directories` | 无需改动 |
| 整个 `.c` / `.cc` / `.cpp` / `.cxx` 源文件 | `cmake/FlagTreeBackendSpec.cmake` 中的 `flagtree_apply_backend_source_overrides` | 无需改动 |
| `python/src/` 下整个 `.h` / `.cc` 文件 | `cmake/FlagTreeOptions.cmake` 中的 `flagtree_python_src_path_set` | 无需改动 |

后端源码放在 `third_party/<backend>/spec_cpp/` 下与被替换主干文件相同的路径，构建时会打印实际生效的替换：

```shell
-- =====================================
-- flagtree backend cmake specialization
-- SPEC: lib/Conversion/TritonGPUToLLVM/FuncOpToLLVM.cpp -> TritonGPUToLLVM
-- SPEC: lib/Dialect/TritonGPU/IR/Ops.cpp -> TritonGPUIR
-- =====================================
```

## 验收要求

某项特化以后端的构建与回归结果通过为准，机制存在本身不构成证据。共享改动若触及某后端特化的组件，仍需复核该后端实现；已记录的各后端例外继续有效。
