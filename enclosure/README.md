# 外壳 R2

外壳配合 hardware/native 中的硬件 R1。上下壳采用卡扣，底托支撑 PCB 边缘，WAGO 拨杆端子露出顶盖，USB Type-C 从端面插入。装配外形约 63 × 33 × 18.8 mm，侧筋最大外宽约 33.42 mm。

直接下载 [ISO-CAN-R2.3mf](models/ISO-CAN-R2.3mf) 可将四个零件导入切片软件。文件是标准分色 3MF 模型，没有绑定拓竹打印机、AMS 槽位、耗材或预生成 G-code。颜色按零件区分，实际显示及耗材分配需在切片软件中确认。

| 零件 | 数量 | 说明 |
| --- | --- | --- |
| Top | 1 | 已将平整顶面朝下摆放 |
| Bottom | 1 | 底面朝下 |
| Button_1 / Button_2 | 各 1 | 顶面朝下，肩部有斜面过渡 |
| Ø2 mm 透明棒 | 3 | 另备，裁长约 8.5 mm，非 3MF 内打印零件 |

[上盖 STL](models/ISO-CAN-R2-Top.stl)、[底壳 STL](models/ISO-CAN-R2-Bottom.stl)、[按钮 1](models/ISO-CAN-R2-Button_1.stl) 和 [按钮 2](models/ISO-CAN-R2-Button_2.stl) 与 3MF 使用同一版封闭网格，单位为毫米。

上盖朝下打印使遮光筒向上生长。按钮单独打印后从壳内装入，限位肩留在壳内。导光棒插进遮光筒，保持下端不压 LED，确认亮度及长度后少量点胶固定，避免胶进入 LED 表面或按键通道。不要将导光棒压在 LED 上作为壳体支撑。

按钮杆与孔的设计直径间隙为 0.6 mm。该值与卡扣松紧、按钮初始间距和实际行程都需要用目标打印机试装。先检查切片预览中的 USB 桥接段、卡扣和内侧台阶，按实际打印条件决定支撑，当前没有完成拓竹 Studio 切片或实物打印验证。

预览中的文字和图案是表面贴图，未转换成可打印文字。透明导光效果也受透明棒材质、端面和 LED 安装高度影响。

源代码位于 [src](src)。安装 Node.js 后，在该目录执行以下命令。

```shell
npm ci
npm run build:preview
npm run build:models
```

build:preview 重建 docs/preview.html，build:models 重建 enclosure/models 与网格检查记录。HTML 内嵌脚本和模型，可离线打开。PCB 三维模型来自嘉立创 EDA 当前工程，器件模型版权归原作者。
