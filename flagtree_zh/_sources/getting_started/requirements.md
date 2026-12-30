# 系统要求

本节包含使用 FlagTree 的要求，包括支持的平台和依赖项。只有在满足所有要求的情况下，FlagTree 才能成功安装和运行。

## 系统软件要求

您可能需要以下系统软件：

- Ubuntu
- Python 3.x

## 后端、Triton 版本和分支

每个后端基于不同版本的 Triton，因此位于不同的受保护分支中。所有这些受保护分支具有同等地位。表中列出的每个后端都配备了 CI/CD 运行器。

|分支|厂商|后端|Triton 版本|用户手册|
|:-----|:-----|:------|:----------------|:--------|
|[main](https://github.com/flagos-ai/flagtree/tree/main)|NVIDIA<br>NVIDIA TileIR<br>AMD<br>燧原（Enflame）<br>天数智芯（ILUVATAR）<br>海光信息（HYGON）<br>摩尔线程（Moore Threads）<br>阿里达摩院（DAMO ACADEMY）<br>华为昇腾（Huawei Ascend）<br>辉羲智能（Huixi）<br>沐曦股份（MetaX）<br>曦望芯科（Sunrise）<br>KLX<br>平头哥（T-Head）<br>进迭时空（SpacemiT）<br>清微智能（Tsingmicro）<br>奕行智能（EVAS Intelligence）|[nvidia](https://github.com/flagos-ai/FlagTree/tree/main/third_party/nvidia/)<br>[tileir](https://github.com/flagos-ai/FlagTree/tree/main/third_party/tileir/)<br>[amd](https://github.com/flagos-ai/FlagTree/tree/main/third_party/amd/)<br>[enflame](https://github.com/flagos-ai/FlagTree/tree/main/third_party/enflame/)<br>[iluvatar](https://github.com/flagos-ai/FlagTree/tree/main/third_party/iluvatar/)<br>[hcu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/hcu/)<br>[mthreads](https://github.com/flagos-ai/FlagTree/tree/main/third_party/mthreads/)<br>[damoacademy](https://github.com/flagos-ai/FlagTree/tree/main/third_party/thrive/)<br>[ascend](https://github.com/flagos-ai/FlagTree/tree/main/third_party/ascend/)<br>[rpu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/rpu/)<br>[metax](https://github.com/flagos-ai/FlagTree/tree/main/third_party/metax/)<br>[sunrise](https://github.com/flagos-ai/FlagTree/tree/main/third_party/sunrise/)<br>[xpu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/xpu/)<br>[ppu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/ppu/)<br>[spacemit](https://github.com/flagos-ai/FlagTree/tree/main/third_party/spacemit/)<br>[tsingmicro](https://github.com/flagos-ai/FlagTree/tree/main/third_party/tsingmicro/)<br>[evas](https://github.com/flagos-ai/FlagTree/tree/main/third_party/evas/)|3.6|[nvidia 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-nvidia)<br>[tileir 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-tileir)<br>[amd 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-amd)<br>[enflame 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-enflame)<br>[iluvatar 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-iluvatar)<br>[hcu 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-hcu)<br>[mthreads 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-mthreads)<br>-<br>[ascend 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-ascend)<br>[rpu 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-rpu)<br>[metax 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-metax)<br>[sunrise 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-sunrise)<br>[xpu 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-xpu)<br>[ppu 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-ppu)<br>[spacemit 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-spacemit)<br>[tsingmicro 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-tsingmicro)<br>[evas 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-evas)|
|[triton_v3.8.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.8.x)|云天励飞（Intellifusion）|[intellifusion](https://github.com/flagos-ai/FlagTree/blob/triton_v3.8.x/third_party/intellifusion/)|3.8|-|
|[triton_v3.7.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.7.x)|清微智能（Tsingmicro）|[tsingmicro](https://github.com/flagos-ai/FlagTree/blob/triton_v3.7.x/third_party/tsingmicro/)|3.7|[tsingmicro 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-tsingmicro)|
|[triton_v3.5.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.5.x)|华为昇腾（Huawei Ascend）|[ascend](https://github.com/flagos-ai/FlagTree/blob/triton_v3.5.x/third_party/ascend/)|3.5|[ascend 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-ascend)|
|[triton_v3.3.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.3.x)|安谋科技（ARM China）<br>ARM64 cpu<br>x86_64 cpu|[aipu](https://github.com/flagos-ai/FlagTree/tree/triton_v3.3.x/third_party/aipu/)<br>[cpu](https://github.com/flagos-ai/FlagTree/tree/triton_v3.3.x/third_party/cpu/)<br>[triton-shared](https://github.com/microsoft/triton-shared)|3.3|[aipu 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-aipu)<br>[cpu 手册](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-cpu)<br>-|
|[triton_v3.2.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.2.x)|寒武纪（Cambricon）|[cambricon](https://github.com/flagos-ai/FlagTree/tree/triton_v3.2.x/third_party/cambricon/)|3.2|-|

`main` 分支（Triton 3.6）仍是生产后端的默认分支。FlagTree 2.3 同时提供 plugin-fl 下一版本所需的 Triton 3.7 接口，后端可以在不破坏基于 3.6 编写的 kernel 与算子库的前提下迁移到 Triton 3.7。

## 各后端上的扩展组件

FlagTree 的扩展组件目前在某些后端上可用：

|后端|Triton 版本|TLE Lite|TLE Struct|TLE Raw|CommonIR|
|:-----|:-------------|:-------|:---------|:------|:--------|
|[nvidia](https://github.com/flagos-ai/FlagTree/tree/main/third_party/nvidia/)|3.6|✅|✅|✅|✅|
|[amd](https://github.com/flagos-ai/FlagTree/tree/main/third_party/amd/)|3.6|✅|✅|||
|[enflame](https://github.com/flagos-ai/FlagTree/tree/main/third_party/enflame/)|3.6|✅|✅|✅|✅|
|[iluvatar](https://github.com/flagos-ai/FlagTree/tree/main/third_party/iluvatar/)|3.6|✅|✅|✅|✅|
|[hcu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/hcu/)|3.6|✅|✅|✅|✅|
|[mthreads](https://github.com/flagos-ai/FlagTree/tree/main/third_party/mthreads/)|3.6|✅|✅||✅|
|[thrive](https://github.com/flagos-ai/FlagTree/tree/main/third_party/thrive/)|3.6|✅|✅|||
|[metax](https://github.com/flagos-ai/FlagTree/tree/main/third_party/metax/)|3.6|✅|✅||✅|
|[sunrise](https://github.com/flagos-ai/FlagTree/tree/main/third_party/sunrise/)|3.6|✅|✅|||
|[xpu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/xpu/)|3.6||✅|✅||
|[ppu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/ppu/)|3.6|✅|✅|✅||
|[spacemit](https://github.com/flagos-ai/FlagTree/tree/main/third_party/spacemit/)|3.6|✅||||
|[tsingmicro](https://github.com/flagos-ai/FlagTree/tree/main/third_party/tsingmicro/)|3.7|✅|✅|||
|[ascend](https://github.com/flagos-ai/FlagTree/tree/main/third_party/ascend/)|3.5||✅|✅|✅|

## 后端集成

以下后端已集成到 FlagTree 中。对于新厂商，您可以参考以下代码链接进行集成：

- [nvidia](https://github.com/flagos-ai/FlagTree/tree/main/third_party/nvidia/)
- [tileir](https://github.com/flagos-ai/FlagTree/tree/main/third_party/tileir/)
- [amd](https://github.com/flagos-ai/FlagTree/tree/main/third_party/amd/)
- [iluvatar](https://github.com/flagos-ai/FlagTree/tree/main/third_party/iluvatar/)
- [mthreads](https://github.com/flagos-ai/FlagTree/tree/main/third_party/mthreads/)
- [xpu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/xpu/)
- [metax](https://github.com/flagos-ai/FlagTree/tree/main/third_party/metax/)
- [hcu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/hcu/)
- [enflame](https://github.com/flagos-ai/FlagTree/tree/main/third_party/enflame/)
- [sunrise](https://github.com/flagos-ai/FlagTree/tree/main/third_party/sunrise/)
- [ppu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/ppu/)
- [spacemit](https://github.com/flagos-ai/FlagTree/tree/main/third_party/spacemit/)
- [rpu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/rpu/)
- [evas](https://github.com/flagos-ai/FlagTree/tree/main/third_party/evas/)
- [damoacademy](https://github.com/flagos-ai/FlagTree/tree/main/third_party/thrive/)
- [intellifusion](https://github.com/flagos-ai/FlagTree/tree/triton_v3.8.x/third_party/intellifusion/)
- [tsingmicro](https://github.com/flagos-ai/FlagTree/tree/triton_v3.7.x/third_party/tsingmicro/)
- [ascend](https://github.com/flagos-ai/FlagTree/tree/triton_v3.5.x/third_party/ascend/)
- [aipu](https://github.com/flagos-ai/FlagTree/tree/triton_v3.3.x/third_party/aipu/)
- [ARM64 cpu](https://github.com/flagos-ai/FlagTree/tree/triton_v3.3.x/third_party/cpu/)
- [cambricon](https://github.com/flagos-ai/FlagTree/tree/triton_v3.2.x/third_party/cambricon/)
