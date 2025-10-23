"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type ZOrder = "baseTop" | "photoTop";

export default function ImageToolPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [baseFile, setBaseFile] = useState<File | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [baseImg, setBaseImg] = useState<HTMLImageElement | null>(null);
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);
  const [zOrder, setZOrder] = useState<ZOrder>("baseTop");

  const [photoScale, setPhotoScale] = useState<number>(1);
  const [photoOffsetX, setPhotoOffsetX] = useState<number>(0);
  const [photoOffsetY, setPhotoOffsetY] = useState<number>(0);

  // 레이아웃 PNG 조정
  const [baseScale, setBaseScale] = useState<number>(1);
  const [baseOffsetX, setBaseOffsetX] = useState<number>(0);
  const [baseOffsetY, setBaseOffsetY] = useState<number>(0);

  // 타이틀 오버레이
  const [titleText, setTitleText] = useState<string>("");
  const [titleSize, setTitleSize] = useState<number>(64);
  const [titleBold, setTitleBold] = useState<boolean>(true);
  const [titleColor, setTitleColor] = useState<string>("#ffffff");
  const [titleStrokeColor, setTitleStrokeColor] = useState<string>("#000000");
  const [titleStrokeWidth, setTitleStrokeWidth] = useState<number>(4);
  const [titleOffsetX, setTitleOffsetX] = useState<number>(0);
  const [titleOffsetY, setTitleOffsetY] = useState<number>(0);
  const [titleCenterX, setTitleCenterX] = useState<boolean>(true);

  // 드래그 상태
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragTarget, setDragTarget] = useState<null | "photo" | "title">(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragOriginRef = useRef<{ x: number; y: number } | null>(null);

  const canvasSize = useMemo(() => {
    if (baseImg) {
      return { w: baseImg.naturalWidth, h: baseImg.naturalHeight };
    }
    // 기본 캔버스 사이즈 (base가 없을 때)
    return { w: 1200, h: 630 };
  }, [baseImg]);

  // File → HTMLImageElement 로더
  function loadImageFromFile(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = (e) => reject(e);
      img.src = url;
    });
  }

  useEffect(() => {
    let active = true;
    if (baseFile) {
      loadImageFromFile(baseFile)
        .then((img) => {
          if (active) setBaseImg(img);
        })
        .catch(() => setBaseImg(null));
    }
    return () => {
      active = false;
    };
  }, [baseFile]);

  useEffect(() => {
    let active = true;
    if (photoFile) {
      loadImageFromFile(photoFile)
        .then((img) => {
          if (active) setPhotoImg(img);
        })
        .catch(() => setPhotoImg(null));
    }
    return () => {
      active = false;
    };
  }, [photoFile]);

  // 캔버스 드로잉
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvasSize.w;
    canvas.height = canvasSize.h;

    // 배경 흰색으로 초기화
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const drawBase = () => {
      if (!baseFile || !baseImg) return;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const imgW = baseImg.naturalWidth * baseScale;
      const imgH = baseImg.naturalHeight * baseScale;
      const x = cx - imgW / 2 + baseOffsetX;
      const y = cy - imgH / 2 + baseOffsetY;
      ctx.drawImage(baseImg, x, y, imgW, imgH);
    };
    const drawPhoto = () => {
      if (!photoFile || !photoImg) return;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      const imgW = photoImg.naturalWidth * photoScale;
      const imgH = photoImg.naturalHeight * photoScale;

      const x = cx - imgW / 2 + photoOffsetX;
      const y = cy - imgH / 2 + photoOffsetY;
      ctx.drawImage(photoImg, x, y, imgW, imgH);
    };

    const drawTitle = () => {
      if (!titleText) return;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `${titleBold ? "700" : "400"} ${titleSize}px sans-serif`;
      const cx = canvas.width / 2 + (titleCenterX ? 0 : titleOffsetX);
      const cy = canvas.height * 0.15 + titleOffsetY;
      if (titleStrokeWidth > 0) {
        ctx.lineWidth = titleStrokeWidth;
        ctx.strokeStyle = titleStrokeColor;
        ctx.strokeText(titleText, cx, cy);
      }
      ctx.fillStyle = titleColor;
      ctx.fillText(titleText, cx, cy);
      ctx.restore();
    };

    if (zOrder === "baseTop") {
      drawPhoto();
      drawBase();
    } else {
      drawBase();
      drawPhoto();
    }
    drawTitle();
  }, [
    baseImg,
    photoImg,
    zOrder,
    photoScale,
    photoOffsetX,
    photoOffsetY,
    baseFile,
    photoFile,
    baseScale,
    baseOffsetX,
    baseOffsetY,
    titleText,
    titleSize,
    titleBold,
    titleColor,
    titleStrokeColor,
    titleStrokeWidth,
    titleOffsetX,
    titleOffsetY,
    canvasSize,
  ]);

  function downloadPNG() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "blogai-representative.png";
    a.click();
  }

  function fitPhotoToCanvas() {
    if (!photoImg) return;
    const scaleW = canvasSize.w / photoImg.naturalWidth;
    const scaleH = canvasSize.h / photoImg.naturalHeight;
    const scale = Math.max(scaleW, scaleH); // cover
    setPhotoScale(Number(scale.toFixed(3)));
    setPhotoOffsetX(0);
    setPhotoOffsetY(0);
  }

  function fitBaseToCanvas() {
    if (!baseImg) return;
    const scaleW = canvasSize.w / baseImg.naturalWidth;
    const scaleH = canvasSize.h / baseImg.naturalHeight;
    const scale = Math.max(scaleW, scaleH);
    setBaseScale(Number(scale.toFixed(3)));
    setBaseOffsetX(0);
    setBaseOffsetY(0);
  }

  function resetAll() {
    setPhotoScale(1);
    setPhotoOffsetX(0);
    setPhotoOffsetY(0);
    setZOrder("baseTop");
    setBaseScale(1);
    setBaseOffsetX(0);
    setBaseOffsetY(0);
    setTitleText("");
    setTitleSize(64);
    setTitleBold(true);
    setTitleColor("#ffffff");
    setTitleStrokeColor("#000000");
    setTitleStrokeWidth(4);
    setTitleOffsetX(0);
    setTitleOffsetY(0);
  }

  // 현재 포토/타이틀의 화면 좌표 계산 유틸
  function getPhotoRect() {
    const canvas = canvasRef.current;
    if (!canvas || !photoImg) return null;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const imgW = photoImg.naturalWidth * photoScale;
    const imgH = photoImg.naturalHeight * photoScale;
    const x = cx - imgW / 2 + photoOffsetX;
    const y = cy - imgH / 2 + photoOffsetY;
    return { x, y, w: imgW, h: imgH };
  }

  function getTitleRect(ctx: CanvasRenderingContext2D) {
    if (!titleText) return null;
    const canvas = canvasRef.current;
    if (!canvas) return null;
    ctx.font = `${titleBold ? "700" : "400"} ${titleSize}px sans-serif`;
    const cx = canvas.width / 2 + titleOffsetX;
    const cy = canvas.height * 0.15 + titleOffsetY;
    const metrics = ctx.measureText(titleText);
    const textW = Math.max(metrics.width, 1);
    const textH = Math.max(titleSize, 1);
    const x = cx - textW / 2;
    const y = cy - textH / 2;
    return { x, y, w: textW, h: textH };
  }

  function clientToCanvas(clientX: number, clientY: number) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }

  function onPointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pt = clientToCanvas(e.clientX, e.clientY);

    // 타이틀 우선 히트 테스트
    const titleRect = getTitleRect(ctx);
    if (
      titleRect &&
      pt.x >= titleRect.x &&
      pt.x <= titleRect.x + titleRect.w &&
      pt.y >= titleRect.y &&
      pt.y <= titleRect.y + titleRect.h
    ) {
      setDragTarget("title");
      setIsDragging(true);
      dragStartRef.current = pt;
      dragOriginRef.current = { x: titleOffsetX, y: titleOffsetY };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
      return;
    }

    // 사진 히트 테스트
    const photoRect = getPhotoRect();
    if (
      photoRect &&
      pt.x >= photoRect.x &&
      pt.x <= photoRect.x + photoRect.w &&
      pt.y >= photoRect.y &&
      pt.y <= photoRect.y + photoRect.h
    ) {
      setDragTarget("photo");
      setIsDragging(true);
      dragStartRef.current = pt;
      dragOriginRef.current = { x: photoOffsetX, y: photoOffsetY };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
      return;
    }
  }

  function onPointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDragging || !dragTarget) return;
    const pt = clientToCanvas(e.clientX, e.clientY);
    const start = dragStartRef.current;
    const origin = dragOriginRef.current;
    if (!start || !origin) return;
    const dx = pt.x - start.x;
    const dy = pt.y - start.y;
    if (dragTarget === "photo") {
      setPhotoOffsetX(Math.round(origin.x + dx));
      setPhotoOffsetY(Math.round(origin.y + dy));
    } else if (dragTarget === "title") {
      setTitleOffsetX(Math.round(origin.x + dx));
      setTitleOffsetY(Math.round(origin.y + dy));
    }
  }

  function onPointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!isDragging) return;
    setIsDragging(false);
    setDragTarget(null);
    dragStartRef.current = null;
    dragOriginRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-black dark:text-white">
        대표 이미지 생성기
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        PNG 레이아웃(프레임)과 촬영 이미지를 합성하여 대표 이미지를 만듭니다.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-black/10 p-4 dark:border-white/10">
          <div className="text-sm font-medium text-black dark:text-white">
            1. 이미지 업로드
          </div>
          <label className="mt-2 block text-sm text-zinc-700 dark:text-zinc-300">
            레이아웃 PNG
          </label>
          <input
            type="file"
            accept="image/png"
            onChange={(e) => setBaseFile(e.target.files?.[0] ?? null)}
            className="mt-1 block w-full text-sm"
          />
          <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">
            촬영 이미지 (JPG/PNG)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
            className="mt-1 block w-full text-sm"
          />

          <div className="mt-4 text-sm font-medium text-black dark:text-white">
            2. 레이어 순서
          </div>
          <select
            value={zOrder}
            onChange={(e) => setZOrder(e.target.value as ZOrder)}
            className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 text-sm dark:border-white/10"
          >
            <option value="baseTop">레이아웃이 위(프레임 위)</option>
            <option value="photoTop">사진이 위</option>
          </select>

          <div className="mt-4 text-sm font-medium text-black dark:text-white">
            3. 사진 위치/크기
          </div>
          <div className="mt-2 grid grid-cols-3 items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
            <div>스케일</div>
            <input
              type="range"
              min={0.1}
              max={3}
              step={0.01}
              value={photoScale}
              onChange={(e) => setPhotoScale(parseFloat(e.target.value))}
              className="col-span-2"
            />
            <div className="tabular-nums text-right">
              {photoScale.toFixed(2)}
            </div>
            <div>오프셋 X</div>
            <input
              type="range"
              min={-canvasSize.w}
              max={canvasSize.w}
              step={1}
              value={photoOffsetX}
              onChange={(e) => setPhotoOffsetX(parseInt(e.target.value))}
              className="col-span-2"
            />
            <div className="tabular-nums text-right">{photoOffsetX}</div>
            <div>오프셋 Y</div>
            <input
              type="range"
              min={-canvasSize.h}
              max={canvasSize.h}
              step={1}
              value={photoOffsetY}
              onChange={(e) => setPhotoOffsetY(parseInt(e.target.value))}
              className="col-span-2"
            />
            <div className="tabular-nums text-right">{photoOffsetY}</div>
          </div>

          <div className="mt-4 text-sm font-medium text-black dark:text-white">
            4. 레이아웃 위치/크기
          </div>
          <div className="mt-2 grid grid-cols-4 items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
            <div>스케일</div>
            <input
              type="range"
              min={0.1}
              max={3}
              step={0.01}
              value={baseScale}
              onChange={(e) => setBaseScale(parseFloat(e.target.value))}
              className="col-span-2"
            />
            <div className="tabular-nums text-right">
              {baseScale.toFixed(2)}
            </div>
            <div>오프셋 X</div>
            <input
              type="range"
              min={-canvasSize.w}
              max={canvasSize.w}
              step={1}
              value={baseOffsetX}
              onChange={(e) => setBaseOffsetX(parseInt(e.target.value))}
              className="col-span-2"
            />
            <div className="tabular-nums text-right">{baseOffsetX}</div>
            <div>오프셋 Y</div>
            <input
              type="range"
              min={-canvasSize.h}
              max={canvasSize.h}
              step={1}
              value={baseOffsetY}
              onChange={(e) => setBaseOffsetY(parseInt(e.target.value))}
              className="col-span-2"
            />
            <div className="tabular-nums text-right">{baseOffsetY}</div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={fitPhotoToCanvas}
              className="rounded-full bg-black px-3 py-2 text-xs text-white dark:bg-white dark:text-black"
            >
              사진 화면맞춤
            </button>
            <button
              onClick={fitBaseToCanvas}
              className="rounded-full border border-black/10 px-3 py-2 text-xs dark:border-white/10"
            >
              레이아웃 화면맞춤
            </button>
            <button
              onClick={resetAll}
              className="rounded-full border border-black/10 px-3 py-2 text-xs dark:border-white/10"
            >
              초기화
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="overflow-auto rounded-xl border border-black/10 bg-white p-2 dark:border-white/10 dark:bg-black">
            <canvas
              ref={canvasRef}
              className="max-w-full"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            ></canvas>
          </div>
          <div className="mt-4 rounded-xl border border-black/10 p-4 text-sm dark:border-white/10">
            <div className="text-sm font-medium text-black dark:text-white">
              5. 타이틀
            </div>
            <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
              <div>
                <label className="block text-zinc-700 dark:text-zinc-300">
                  텍스트
                </label>
                <input
                  type="text"
                  value={titleText}
                  onChange={(e) => setTitleText(e.target.value)}
                  placeholder="예: 제주 감성 카페 투어"
                  className="mt-1 w-full rounded border border-black/10 bg-transparent p-2 dark:border-white/10"
                />
              </div>
              <div className="grid grid-cols-2 items-center gap-2">
                <div>
                  <label className="block text-zinc-700 dark:text-zinc-300">
                    크기
                  </label>
                  <input
                    type="range"
                    min={12}
                    max={160}
                    step={1}
                    value={titleSize}
                    onChange={(e) => setTitleSize(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-zinc-700 dark:text-zinc-300">
                    굵게
                  </label>
                  <input
                    type="checkbox"
                    checked={titleBold}
                    onChange={(e) => setTitleBold(e.target.checked)}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="title-center-x"
                  type="checkbox"
                  checked={titleCenterX}
                  onChange={(e) => setTitleCenterX(e.target.checked)}
                />
                <label
                  htmlFor="title-center-x"
                  className="text-zinc-700 dark:text-zinc-300"
                >
                  X축 가운데 정렬
                </label>
              </div>
              <div className="grid grid-cols-2 items-center gap-2">
                <div>
                  <label className="block text-zinc-700 dark:text-zinc-300">
                    색상
                  </label>
                  <input
                    type="color"
                    value={titleColor}
                    onChange={(e) => setTitleColor(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-zinc-700 dark:text-zinc-300">
                    외곽선 색
                  </label>
                  <input
                    type="color"
                    value={titleStrokeColor}
                    onChange={(e) => setTitleStrokeColor(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 items-center gap-2">
                <div>
                  <label className="block text-zinc-700 dark:text-zinc-300">
                    외곽선 두께
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={12}
                    step={1}
                    value={titleStrokeWidth}
                    onChange={(e) =>
                      setTitleStrokeWidth(parseInt(e.target.value))
                    }
                    className="w-full"
                  />
                </div>
                <div />
              </div>
              <div className="grid grid-cols-3 items-center gap-2">
                <div>오프셋 X</div>
                <input
                  type="range"
                  min={-canvasSize.w}
                  max={canvasSize.w}
                  step={1}
                  value={titleOffsetX}
                  onChange={(e) => setTitleOffsetX(parseInt(e.target.value))}
                  className="col-span-2"
                />
                <div>오프셋 Y</div>
                <input
                  type="range"
                  min={-canvasSize.h}
                  max={canvasSize.h}
                  step={1}
                  value={titleOffsetY}
                  onChange={(e) => setTitleOffsetY(parseInt(e.target.value))}
                  className="col-span-2"
                />
              </div>
            </div>
          </div>
          <div className="mt-3 flex justify-end">
            <button
              onClick={downloadPNG}
              className="rounded-full bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black"
            >
              PNG로 다운로드
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
