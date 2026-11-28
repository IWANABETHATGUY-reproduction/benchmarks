import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2962 } from '../c29/c2962';
import { Component2963 } from '../c29/c2963';
import { Component2964 } from '../c29/c2964';

interface Item987<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode987 { Compact, Expanded, Hidden }

export interface Component987Props extends BaseProps {
  label?: string;
  initialMode?: Mode987;
  children?: ReactNode;
}

function computeItems987(seed: number, size: number): Item987[] {
  const items: Item987[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 827) % 997 });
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

export function Component987({ id, depth, className, onSelect, label = 'Component 987', initialMode = Mode987.Compact }: Component987Props) {
  const [mode, setMode] = useState<Mode987>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems987(827, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode987.Compact ? Mode987.Expanded : Mode987.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode987.Hidden) return null;

  return (
    <section className={classNames('component-987', className, mode === Mode987.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode987.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2962 id={id + '-2962'} depth={depth + 1} onSelect={onSelect} />
        <Component2963 id={id + '-2963'} depth={depth + 1} onSelect={onSelect} />
        <Component2964 id={id + '-2964'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
