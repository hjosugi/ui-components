import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  Alert,
  Badge,
  Button,
  Calendar,
  CommandPalette,
  DataTable,
  Drawer,
  Field,
  FileDrop,
  Input,
  Modal,
  Pagination,
  Progress,
  Rating,
  Segmented,
  Switch,
  Table,
  Tabs,
  Toast,
} from "../src";

describe("Button", () => {
  it("disables itself and reports busy while loading", () => {
    render(<Button loading>保存</Button>);
    const button = screen.getByRole("button", { name: "保存" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });
});

describe("Tabs", () => {
  it("switches panels with arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <Tabs
        items={[
          { id: "overview", label: "概要", content: "概要パネル" },
          { id: "settings", label: "設定", content: "設定パネル" },
        ]}
      />,
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    tabs[0]?.focus();
    await user.keyboard("{ArrowRight}");
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("設定パネル")).toBeVisible();
    await user.keyboard("{ArrowRight}");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });
});

describe("Accordion", () => {
  it("uses details so the default item is open", () => {
    render(
      <Accordion
        defaultOpen={["one"]}
        items={[
          { id: "one", title: "質問 1", content: "回答 1" },
          { id: "two", title: "質問 2", content: "回答 2" },
        ]}
      />,
    );

    expect(screen.getByText("質問 1").closest("details")).toHaveAttribute("open");
    expect(screen.getByText("質問 2").closest("details")).not.toHaveAttribute("open");
  });
});

describe("DataTable", () => {
  it("sorts rows and exposes aria-sort", async () => {
    const user = userEvent.setup();
    const rows = [
      { id: "1", name: "b", count: 2 },
      { id: "2", name: "a", count: 3 },
    ];

    render(
      <DataTable
        rowKey={(row) => row.id}
        columns={[
          { key: "name", header: "名前", sortable: true },
          { key: "count", header: "件数", sortable: true, align: "end" },
        ]}
        rows={rows}
      />,
    );

    const header = screen.getByRole("button", { name: /件数/ });
    await user.click(header);
    expect(header.closest("th")).toHaveAttribute("aria-sort", "ascending");
    expect(screen.getAllByRole("row").slice(1).map((row) => row.textContent)).toEqual(["b2", "a3"]);

    await user.click(header);
    expect(header.closest("th")).toHaveAttribute("aria-sort", "descending");
    expect(screen.getAllByRole("row").slice(1).map((row) => row.textContent)).toEqual(["a3", "b2"]);
  });
});

describe("Calendar", () => {
  it("moves between months and selects a day", async () => {
    const user = userEvent.setup();
    render(<Calendar initialYear={2026} initialMonth={10} defaultSelected="2026-11-29" />);

    expect(screen.getByText("2026年 11月")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "次の月" }));
    expect(screen.getByText("2026年 12月")).toBeInTheDocument();

    const day = screen.getByRole("button", { name: "2026年12月1日" });
    await user.click(day);
    expect(day).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Form controls", () => {
  it("links a Field label to its input", () => {
    render(
      <Field label="メールアドレス" htmlFor="email" hint="招待メールを送ります。">
        <Input id="email" />
      </Field>,
    );

    expect(screen.getByLabelText("メールアドレス")).toHaveAttribute("id", "email");
    expect(screen.getByText("招待メールを送ります。")).toBeInTheDocument();
  });

  it("toggles a switch", async () => {
    const user = userEvent.setup();
    render(<Switch label="メール通知" defaultChecked />);

    const toggle = screen.getByRole("switch", { name: "メール通知" });
    expect(toggle).toBeChecked();
    await user.click(toggle);
    expect(toggle).not.toBeChecked();
  });
});

describe("Modal", () => {
  it("renders an open dialog and closes it", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="確認">
        本文
      </Modal>,
    );

    expect(screen.getByRole("dialog")).toHaveAttribute("open");
    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("Drawer", () => {
  it("renders an open side panel", () => {
    render(
      <Drawer open onClose={() => {}} title="通知設定">
        本文
      </Drawer>,
    );
    expect(screen.getByRole("dialog")).toHaveAttribute("open");
  });
});

describe("FileDrop", () => {
  it("lists an uploaded file", async () => {
    const user = userEvent.setup();
    const { container } = render(<FileDrop />);
    const input = container.querySelector('input[type="file"]');
    expect(input).not.toBeNull();
    await user.upload(input as HTMLInputElement, new File(["hello"], "note.txt", { type: "text/plain" }));
    expect(screen.getByText("note.txt")).toBeInTheDocument();
  });
});

describe("CommandPalette", () => {
  it("filters items and selects with Enter", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onClose = vi.fn();

    render(
      <CommandPalette
        open
        onClose={onClose}
        onSelect={onSelect}
        items={[
          { id: "deploy", label: "デプロイを開始", hint: "production" },
          { id: "logs", label: "ログを開く" },
        ]}
      />,
    );

    const input = screen.getByRole("combobox");
    await user.type(input, "ログ");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "logs" }));
    expect(onClose).toHaveBeenCalled();
  });
});

describe("Pagination", () => {
  it("moves between pages", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Pagination current={4} total={12} onChange={onChange} />);

    expect(screen.getByRole("button", { name: "Page 4" })).toHaveAttribute("aria-current", "page");
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(onChange).toHaveBeenCalledWith(5);
    await user.click(screen.getByRole("button", { name: "Page 12" }));
    expect(onChange).toHaveBeenCalledWith(12);
  });
});

describe("Rating", () => {
  it("reports the clicked score", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Rating value={3} onChange={onChange} />);

    expect(screen.getByRole("button", { name: "3 of 5" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "5 of 5" }));
    expect(onChange).toHaveBeenCalledWith(5);
  });
});

describe("Segmented", () => {
  it("marks the active option", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Segmented
        label="表示密度"
        value="compact"
        onChange={onChange}
        options={[
          { value: "compact", label: "コンパクト" },
          { value: "comfortable", label: "標準" },
        ]}
      />,
    );

    expect(screen.getByRole("button", { name: "コンパクト" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "標準" }));
    expect(onChange).toHaveBeenCalledWith("comfortable");
  });
});

describe("dismissible feedback", () => {
  it("closes an alert", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Alert tone="info" title="お知らせ" onClose={onClose}>
        本文
      </Alert>,
    );
    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes a toast", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Toast tone="success" title="保存しました" onClose={onClose}>
        本文
      </Toast>,
    );
    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("CommandPalette keyboard", () => {
  it("moves with arrows and selects with Enter", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <CommandPalette
        open
        onClose={() => {}}
        onSelect={onSelect}
        items={[
          { id: "deploy", label: "デプロイを開始" },
          { id: "logs", label: "ログを開く" },
        ]}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "logs" }));
  });
});

describe("accessibility", () => {
  it("has no WCAG A/AA violations in a composed view", async () => {
    const { container } = render(
      <main>
        <h1>見出し</h1>
        <Field label="検索" htmlFor="q">
          <Input id="q" placeholder="検索" />
        </Field>
        <Button>保存</Button>
        <Badge tone="success">成功</Badge>
        <Alert tone="info" title="お知らせ">
          本文
        </Alert>
        <Progress value={40} label="進捗" />
        <Tabs
          items={[
            { id: "a", label: "概要", content: "内容" },
            { id: "b", label: "設定", content: "設定" },
          ]}
        />
        <Table caption="一覧">
          <thead>
            <tr>
              <th scope="col">名前</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>例</td>
            </tr>
          </tbody>
        </Table>
      </main>,
    );

    const results = await axe.run(container, {
      rules: {
        "color-contrast": { enabled: false },
        region: { enabled: false },
        "page-has-heading-one": { enabled: false },
      },
    });

    expect(results.violations).toEqual([]);
  });
});
