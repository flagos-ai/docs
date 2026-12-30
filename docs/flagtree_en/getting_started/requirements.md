# Requirements

This section includes requirements about using FlagTree, including supported platforms and dependencies. FlagTree can be successfully installed and run only when all requirements are met.

## System software requirements

You may need the following system softwares:

- Ubuntu
- Python 3.x

## Backends, Triton versions, and branches

Each backend is based on different versions of Triton, and therefore resides in different protected branches. All these protected branches have equal status. CI/CD runners are provisioned for every backend listed in the table.

|Branch|Vendor|Backend|Triton version|User Guide|
|:-----|:-----|:------|:----------------|:--------|
|[main](https://github.com/flagos-ai/flagtree/tree/main)|NVIDIA<br>NVIDIA TileIR<br>AMD<br>Enflame（燧原）<br>ILUVATAR（天数智芯）<br>HYGON（海光信息）<br>Moore Threads（摩尔线程）<br>DAMO ACADEMY（阿里达摩院）<br>Huawei Ascend（华为昇腾）<br>Huixi（辉羲智能）<br>MetaX（沐曦股份）<br>Sunrise（曦望芯科）<br>KLX<br>T-Head（平头哥）<br>SpacemiT（进迭时空）<br>Tsingmicro（清微智能）<br>EVAS Intelligence（奕行智能）|[nvidia](https://github.com/flagos-ai/FlagTree/tree/main/third_party/nvidia/)<br>[tileir](https://github.com/flagos-ai/FlagTree/tree/main/third_party/tileir/)<br>[amd](https://github.com/flagos-ai/FlagTree/tree/main/third_party/amd/)<br>[enflame](https://github.com/flagos-ai/FlagTree/tree/main/third_party/enflame/)<br>[iluvatar](https://github.com/flagos-ai/FlagTree/tree/main/third_party/iluvatar/)<br>[hcu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/hcu/)<br>[mthreads](https://github.com/flagos-ai/FlagTree/tree/main/third_party/mthreads/)<br>[damoacademy](https://github.com/flagos-ai/FlagTree/tree/main/third_party/thrive/)<br>[ascend](https://github.com/flagos-ai/FlagTree/tree/main/third_party/ascend/)<br>[rpu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/rpu/)<br>[metax](https://github.com/flagos-ai/FlagTree/tree/main/third_party/metax/)<br>[sunrise](https://github.com/flagos-ai/FlagTree/tree/main/third_party/sunrise/)<br>[xpu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/xpu/)<br>[ppu](https://github.com/flagos-ai/FlagTree/tree/main/third_party/ppu/)<br>[spacemit](https://github.com/flagos-ai/FlagTree/tree/main/third_party/spacemit/)<br>[tsingmicro](https://github.com/flagos-ai/FlagTree/tree/main/third_party/tsingmicro/)<br>[evas](https://github.com/flagos-ai/FlagTree/tree/main/third_party/evas/)|3.6|[nvidia guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-nvidia)<br>[tileir guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-tileir)<br>[amd guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-amd)<br>[enflame guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-enflame)<br>[iluvatar guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-iluvatar)<br>[hcu guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-hcu)<br>[mthreads guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-mthreads)<br>-<br>[ascend guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-ascend)<br>[rpu guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-rpu)<br>[metax guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-metax)<br>[sunrise guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-sunrise)<br>[xpu guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-xpu)<br>[ppu guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-ppu)<br>[spacemit guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-spacemit)<br>[tsingmicro guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-tsingmicro)<br>[evas guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-evas)|
|[triton_v3.8.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.8.x)|Intellifusion（云天励飞）|[intellifusion](https://github.com/flagos-ai/FlagTree/blob/triton_v3.8.x/third_party/intellifusion/)|3.8|-|
|[triton_v3.7.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.7.x)|Tsingmicro（清微智能）|[tsingmicro](https://github.com/flagos-ai/FlagTree/blob/triton_v3.7.x/third_party/tsingmicro/)|3.7|[tsingmicro guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-tsingmicro)|
|[triton_v3.5.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.5.x)|Huawei Ascend（华为昇腾）|[ascend](https://github.com/flagos-ai/FlagTree/blob/triton_v3.5.x/third_party/ascend/)|3.5|[ascend guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-ascend)|
|[triton_v3.3.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.3.x)|ARM China（安谋科技）<br>ARM64 cpu<br>x86_64 cpu|[aipu](https://github.com/flagos-ai/FlagTree/tree/triton_v3.3.x/third_party/aipu/)<br>[cpu](https://github.com/flagos-ai/FlagTree/tree/triton_v3.3.x/third_party/cpu/)<br>[triton-shared](https://github.com/microsoft/triton-shared)|3.3|[aipu guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-aipu)<br>[cpu guide](https://github.com/flagos-ai/FlagTree/wiki/User-manual-for-cpu)<br>-|
|[triton_v3.2.x](https://github.com/flagos-ai/flagtree/tree/triton_v3.2.x)|Cambricon（寒武纪）|[cambricon](https://github.com/flagos-ai/FlagTree/tree/triton_v3.2.x/third_party/cambricon/)|3.2|-|

The `main` branch (Triton 3.6) remains the default line for the production backends. FlagTree 2.3 also provides the Triton 3.7 interfaces required by the next plugin-fl release next to them, so a backend can move to Triton 3.7 without breaking kernels and operator libraries written against 3.6.

## Extension components by backend

FlagTree's extension components are currently available on some backends:

|Backend|Triton version|TLE Lite|TLE Struct|TLE Raw|CommonIR|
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

## Backend integrations

The following backends have been integrated into FlagTree. For new vendors, you can refer to the following code links for your integrations:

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
