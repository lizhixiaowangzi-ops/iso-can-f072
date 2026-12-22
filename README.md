# ISO CAN · F072

**单路 USB 转隔离 CAN 通讯模块，附可编辑嘉立创 EDA 工程与可打印外壳。**

STM32F072CBT6 · USB Type-C · gs_usb · CAN 2.0A/B · 设计最高速率 1 Mbps

![外壳装配预览](docs/images/enclosure-assembled.png)

这是一个面向 CAN 调试、设备联调与嵌入式开发的硬件项目。USB 提供逻辑侧电源，CA-IS3050CG 隔离收发器与 F0505XT-1WR3 隔离电源连接独立的 CAN 侧，输出使用 WAGO 三位拨杆端子。

当前公开的是 **硬件 R1 / 外壳 R2 设计快照**。原理图、PCB 和外壳文件已完成文件级检查，尚未完成打板、上电、USB 枚举、CAN 收发及外壳实物试装。1 Mbps 为设计目标。

[查看项目介绍页](https://lizhixiaowangzi-ops.github.io/iso-can-f072/) · [交互式 3D 预览](https://lizhixiaowangzi-ops.github.io/iso-can-f072/preview.html) · [原理图 PDF](hardware/schematic.pdf) · [BOM 与贴装状态](hardware/bom/assembly.csv) · [打印模型 3MF](enclosure/models/ISO-CAN-R2.3mf)

GitHub 文件页面可查看 HTML 源码。下载仓库后，用浏览器打开 docs/index.html 或 docs/preview.html，即可离线浏览和旋转模型。

| 项目 | 当前设计 |
| --- | --- |
| MCU | STM32F072CBT6，LQFP48 |
| USB | Type-C USB 2.0 Full Speed，USBLC6-2SC6 保护 |
| CAN | 单通道 CAN 2.0A/B，最高 1 Mbps 设计目标 |
| 固件 | candleLight_fw，选择 CONVERTDEVICE_xCAN 目标 |
| 隔离收发器 | CA-IS3050CG，无独立 EN 引脚 |
| 隔离电源 | F0505XT-1WR3，5 V 输入、5 V 非稳压输出 |
| 输出端子 | WAGO 2601-1103，CANH / CANL / GND_ISO |
| 终端 | 拨码开关控制的 120 Ω 电阻 |
| 调试 | SWD、BOOT0 与 RESET 按键 |
| 指示灯 | PWR / RX / TX |
| PCB | 双层，主体约 59 × 29 mm，USB 下方凸台约 0.945 mm，四角 R1.25 |
| 外壳 | 上下分体卡扣结构，外形约 63 × 33 × 18.8 mm，局部筋位最大宽约 33.42 mm |

![PCB 三维预览](docs/images/pcb-3d.png)

可编辑工程入口是 [hardware/native/ISO-CAN-F072-R1.eprj3](hardware/native/ISO-CAN-F072-R1.eprj3)。请完整下载 hardware/native 目录，再使用嘉立创 EDA 专业版打开入口文件。sch、pcb、panel 目录与入口文件需要一起保留。

| 资料 | 位置 |
| --- | --- |
| 原理图与 PCB 源文件 | [hardware/native](hardware/native) |
| 三页原理图 PDF | [hardware/schematic.pdf](hardware/schematic.pdf) |
| 原生导出 BOM（转 UTF-8 CSV） | [hardware/bom/native-bom.csv](hardware/bom/native-bom.csv) |
| 带 DNP / 首次上电状态的 BOM | [hardware/bom/assembly.csv](hardware/bom/assembly.csv) |
| 固件目标与引脚核对 | [firmware/README.md](firmware/README.md) |
| 接线和首次上电 | [docs/bringup.md](docs/bringup.md) |
| 外壳打印、装配及源代码 | [enclosure/README.md](enclosure/README.md) |
| 文件检查记录 | [docs/verification](docs/verification) |
| 第三方来源与许可 | [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) |

**首次上电先保持 R11 断开。** 装上 R10 预负载，测量 TP1 相对 TP2 的隔离电源输出，确认满足 4.5–5.5 V 后，断电再装 R11。GND 与 GND_ISO 保持分离。该范围是本设计的调试检查条件，不能替代电源在负载、温度和插拔条件下的测试。

L1 默认不装，R15、R16 为 0 Ω 旁路。Y1、C11、C13 默认不装，所选固件使用 HSI48 和 USB CRS。更换固件目标或改装电感时，应同步复核引脚、时钟和贴装状态。

本次重新打开工程副本后，54 个器件、194 个焊盘网络与原理图一致，飞线为 0，原生严格 DRC 通过。R2 的上盖、底壳和两枚按键分别构成单个封闭实体。检查记录只描述文件和网格状态，电气性能、隔离能力、切片效果及卡扣配合仍待实物验证。

外壳 R2 使用三根 Ø2 mm、长约 8.5 mm 的透明棒作为导光件，遮光筒随上盖打印。按钮从壳内装入，由限位肩防脱。3MF 仅包含壳体和两枚按钮，已按打印朝向分开放置，尚未包含特定打印机、耗材或喷嘴的切片参数。预览中的文字是贴图，未做成多色打印文字。

![外壳拆解预览](docs/images/enclosure-exploded.png)

开发参考 [candle-usb/candleLight_fw](https://github.com/candle-usb/candleLight_fw)、[HubertD/candleLight](https://github.com/HubertD/candleLight) 和 [makerbase-mks/CANable-MKS](https://github.com/makerbase-mks/CANable-MKS)。本项目独立维护，引用的产品名称与商标归各自权利人所有。

原创设计文件、外壳代码与文档采用 [MIT 许可证](LICENSE)。第三方库、固件和器件模型保留各自适用的许可，参阅 [来源说明](THIRD_PARTY_NOTICES.md)。
