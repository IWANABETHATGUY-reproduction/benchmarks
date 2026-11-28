import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component148 } from '../c1/c148';
import { Component149 } from '../c1/c149';
import { Component150 } from '../c1/c150';

interface Item49<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode49 { Compact, Expanded, Hidden }

export interface Component49Props extends BaseProps {
  label?: string;
  initialMode?: Mode49;
  children?: ReactNode;
}

function computeItems49(seed: number, size: number): Item49[] {
  const items: Item49[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 865) % 997 });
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

export function Component49({ id, depth, className, onSelect, label = 'Component 49', initialMode = Mode49.Compact }: Component49Props) {
  const [mode, setMode] = useState<Mode49>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems49(865, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode49.Compact ? Mode49.Expanded : Mode49.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode49.Hidden) return null;

  return (
    <section className={classNames('component-49', className, mode === Mode49.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode49.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component148 id={id + '-148'} depth={depth + 1} onSelect={onSelect} />
        <Component149 id={id + '-149'} depth={depth + 1} onSelect={onSelect} />
        <Component150 id={id + '-150'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
