# public/models/

Real 3D exports of team CAD, used by the home intro ("Loading Icarus"). Never put generated or placeholder models here.

## Exporting from SolidWorks

1. Open the top-level assembly. For the 2020 aerobody that's `SS-0A-001.SLDASM` from the Solar and MPPT drive.
2. Choose File > Save As > **glTF Binary (*.glb)**. This is in SolidWorks 2019 and later.
3. Keep parts as separate meshes. The intro builds the car part by part, so one merged mesh would appear all at once.
4. Aim for under about 15 MB. Hide fasteners and internal parts nobody will see before exporting.
5. Save the file here, e.g. `aerobody-2020.glb`, then set `model: "/models/aerobody-2020.glb"` in `content/intro.ts`.
6. If the car drives backwards or sideways, change `forward` in `content/intro.ts` (`+z`, `-z`, `+x` or `-x`).
