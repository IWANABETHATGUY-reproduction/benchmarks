import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component172 } from '../c1/c172';
import { Component173 } from '../c1/c173';
import { Component174 } from '../c1/c174';

interface Item57<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode57 { Compact, Expanded, Hidden }

export interface Component57Props extends BaseProps {
  label?: string;
  initialMode?: Mode57;
  children?: ReactNode;
}

function computeItems57(seed: number, size: number): Item57[] {
  const items: Item57[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 923) % 997 });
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

export function Component57({ id, depth, className, onSelect, label = 'Component 57', initialMode = Mode57.Compact }: Component57Props) {
  const [mode, setMode] = useState<Mode57>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems57(923, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode57.Compact ? Mode57.Expanded : Mode57.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode57.Hidden) return null;

  return (
    <section className={classNames('component-57', className, mode === Mode57.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode57.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component172 id={id + '-172'} depth={depth + 1} onSelect={onSelect} />
        <Component173 id={id + '-173'} depth={depth + 1} onSelect={onSelect} />
        <Component174 id={id + '-174'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
