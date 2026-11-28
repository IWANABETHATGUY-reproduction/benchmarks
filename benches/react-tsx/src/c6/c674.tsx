import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2023 } from '../c20/c2023';
import { Component2024 } from '../c20/c2024';
import { Component2025 } from '../c20/c2025';

interface Item674<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode674 { Compact, Expanded, Hidden }

export interface Component674Props extends BaseProps {
  label?: string;
  initialMode?: Mode674;
  children?: ReactNode;
}

function computeItems674(seed: number, size: number): Item674[] {
  const items: Item674[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 174) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component674({ id, depth, className, onSelect, label = 'Component 674', initialMode = Mode674.Compact }: Component674Props) {
  const [mode, setMode] = useState<Mode674>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems674(174, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode674.Compact ? Mode674.Expanded : Mode674.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode674.Hidden) return null;

  return (
    <section className={classNames('component-674', className, mode === Mode674.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode674.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2023 id={id + '-2023'} depth={depth + 1} onSelect={onSelect} />
        <Component2024 id={id + '-2024'} depth={depth + 1} onSelect={onSelect} />
        <Component2025 id={id + '-2025'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
