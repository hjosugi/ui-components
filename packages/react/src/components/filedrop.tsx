import { useState } from "react";
import type { CSSProperties, ChangeEvent, DragEvent } from "react";
import { Icon } from "../icons";

export interface FileDropProps {
  label?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  onFiles?: (files: File[]) => void;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileDrop({ label = "ファイルを選択", hint = "クリックまたはドラッグ & ドロップ（10 MB まで）", accept, multiple = false, onFiles }: FileDropProps) {
  const [files, setFiles] = useState<File[]>([]);

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    const next = multiple ? [...files, ...Array.from(list)] : Array.from(list).slice(0, 1);
    setFiles(next);
    onFiles?.(next);
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    addFiles(event.target.files);
    event.target.value = "";
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  }

  return (
    <div className="uc-stack" style={{ "--uc-stack-gap": "var(--uc-space-3)" } as CSSProperties}>
      <label
        className="uc-dropzone"
        onDragOver={(event) => event.preventDefault()}
        onDrop={onDrop}
      >
        <span className="uc-dropzone__icon" aria-hidden="true">
          <Icon name="upload" size={20} />
        </span>
        <span className="uc-dropzone__title">{label}</span>
        <span className="uc-dropzone__hint">{hint}</span>
        <input
          type="file"
          className="uc-visually-hidden"
          accept={accept}
          multiple={multiple}
          onChange={onChange}
        />
      </label>
      {files.length > 0 ? (
        <ul className="uc-file-list">
          {files.map((file) => (
            <li className="uc-file" key={`${file.name}-${file.size}-${file.lastModified}`}>
              <span className="uc-file__name">{file.name}</span>
              <span className="uc-file__size">{formatSize(file.size)}</span>
              <button
                type="button"
                className="uc-icon-btn uc-icon-btn--sm uc-icon-btn--ghost"
                aria-label={`${file.name} を削除`}
                onClick={() => {
                  const next = files.filter((item) => item !== file);
                  setFiles(next);
                  onFiles?.(next);
                }}
              >
                <Icon name="x" size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
