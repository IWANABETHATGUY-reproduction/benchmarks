import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component913 } from '../c9/c913';
import { Component914 } from '../c9/c914';
import { Component915 } from '../c9/c915';

interface Item304<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode304 { Compact, Expanded, Hidden }

export interface Component304Props extends BaseProps {
  label?: string;
  initialMode?: Mode304;
  children?: ReactNode;
}

function computeItems304(seed: number, size: number): Item304[] {
  const items: Item304[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 892) % 997 });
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

export function Component304({ id, depth, className, onSelect, label = 'Component 304', initialMode = Mode304.Compact }: Component304Props) {
  const [mode, setMode] = useState<Mode304>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems304(892, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode304.Compact ? Mode304.Expanded : Mode304.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode304.Hidden) return null;

  return (
    <section className={classNames('component-304', className, mode === Mode304.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode304.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component913 id={id + '-913'} depth={depth + 1} onSelect={onSelect} />
        <Component914 id={id + '-914'} depth={depth + 1} onSelect={onSelect} />
        <Component915 id={id + '-915'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
