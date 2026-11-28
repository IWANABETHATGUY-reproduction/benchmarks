import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2026 } from '../c20/c2026';
import { Component2027 } from '../c20/c2027';
import { Component2028 } from '../c20/c2028';

interface Item675<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode675 { Compact, Expanded, Hidden }

export interface Component675Props extends BaseProps {
  label?: string;
  initialMode?: Mode675;
  children?: ReactNode;
}

function computeItems675(seed: number, size: number): Item675[] {
  const items: Item675[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 746) % 997 });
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

export function Component675({ id, depth, className, onSelect, label = 'Component 675', initialMode = Mode675.Compact }: Component675Props) {
  const [mode, setMode] = useState<Mode675>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems675(746, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode675.Compact ? Mode675.Expanded : Mode675.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode675.Hidden) return null;

  return (
    <section className={classNames('component-675', className, mode === Mode675.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode675.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2026 id={id + '-2026'} depth={depth + 1} onSelect={onSelect} />
        <Component2027 id={id + '-2027'} depth={depth + 1} onSelect={onSelect} />
        <Component2028 id={id + '-2028'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
