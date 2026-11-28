import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2047 } from '../c20/c2047';
import { Component2048 } from '../c20/c2048';
import { Component2049 } from '../c20/c2049';

interface Item682<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode682 { Compact, Expanded, Hidden }

export interface Component682Props extends BaseProps {
  label?: string;
  initialMode?: Mode682;
  children?: ReactNode;
}

function computeItems682(seed: number, size: number): Item682[] {
  const items: Item682[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 35) % 997 });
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

export function Component682({ id, depth, className, onSelect, label = 'Component 682', initialMode = Mode682.Compact }: Component682Props) {
  const [mode, setMode] = useState<Mode682>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems682(35, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode682.Compact ? Mode682.Expanded : Mode682.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode682.Hidden) return null;

  return (
    <section className={classNames('component-682', className, mode === Mode682.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode682.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2047 id={id + '-2047'} depth={depth + 1} onSelect={onSelect} />
        <Component2048 id={id + '-2048'} depth={depth + 1} onSelect={onSelect} />
        <Component2049 id={id + '-2049'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
