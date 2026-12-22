# 固件目标与引脚

本硬件按 [candleLight_fw](https://github.com/candle-usb/candleLight_fw) 的 CONVERTDEVICE_xCAN 目标设计。使用目标名 CONVERTDEVICE_xCAN_fw，预期无需修改源码。当前没有编译或上板验证，因此仓库不提供未经验证的固件二进制。

核对版本为 [c472b91232925f914a396c1493dc48d1c9887089](https://github.com/candle-usb/candleLight_fw/tree/c472b91232925f914a396c1493dc48d1c9887089)。本地核对过的五份源文件与该提交逐字节一致，文件路径和 SHA-256 见 [source-lock.json](source-lock.json)。

| 功能 | MCU GPIO | LQFP48 引脚 | 配置 |
| --- | --- | --- | --- |
| USB DM | PA11 | 32 | USB FS |
| USB DP | PA12 | 33 | USB FS |
| CAN RX | PB8 | 45 | AF4 |
| CAN TX | PB9 | 46 | AF4 |
| RX LED | PA0 | 10 | 低电平点亮 |
| TX LED | PA1 | 11 | 低电平点亮 |
| SWDIO | PA13 | 34 | 调试 |
| SWCLK | PA14 | 37 | 调试 |
| BOOT0 | BOOT0 | 44 | 10 kΩ 下拉，BOOT 按键拉高 |
| NRST | NRST | 7 | RESET 按键拉低 |

[include/config.h](https://github.com/candle-usb/candleLight_fw/blob/c472b91232925f914a396c1493dc48d1c9887089/include/config.h) 的 BOARD_CONVERTDEVICE_xCAN 分支定义 PA0 / PA1 及低电平有效，不定义收发器 EN 或待机控制。CA-IS3050CG 没有独立 EN，引脚保持与芯片一致。PC13 无需接入收发器。

[src/device/device_f0.c](https://github.com/candle-usb/candleLight_fw/blob/c472b91232925f914a396c1493dc48d1c9887089/src/device/device_f0.c) 将 PB8 / PB9 配置为 GPIO_AF4_CAN。该目标未指定 CONFIG_HSE_OSC_SPEED，走 HSI48 分支并以 USB SOF 为 CRS 同步源。Y1 为 8 MHz 预留位，与 C11 / C13 一起默认不装。USB 内部上拉由 MCU USB 外设控制，硬件未另加外部 D+ 上拉。

以下命令复现所核对的固件目标。先准备符合上游要求的 arm-none-eabi GCC、newlib、CMake 与构建工具，再参考上游 README。

```shell
git clone https://github.com/candle-usb/candleLight_fw.git
cd candleLight_fw
git checkout c472b91232925f914a396c1493dc48d1c9887089
cmake -S . -B build -DCMAKE_TOOLCHAIN_FILE=cmake/arm-none-eabi-gcc.cmake -DCMAKE_BUILD_TYPE=Release
cmake --build build --target CONVERTDEVICE_xCAN_fw
```

烧录时选择该目标的输出文件，保留 MCU 系统 Bootloader，使用正确的 Flash 地址与调试器配置。完成首次电源检查后，可通过 SWD 或 BOOT0 + RESET 进入系统 Bootloader。首次烧录和 USB DFU 枚举尚待实物验证。
