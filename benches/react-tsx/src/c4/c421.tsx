import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1264 } from '../c12/c1264';
import { Component1265 } from '../c12/c1265';
import { Component1266 } from '../c12/c1266';

interface Item421<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode421 { Compact, Expanded, Hidden }

export interface Component421Props extends BaseProps {
  label?: string;
  initialMode?: Mode421;
  children?: ReactNode;
}

function computeItems421(seed: number, size: number): Item421[] {
  const items: Item421[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 822) % 997 });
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

export function Component421({ id, depth, className, onSelect, label = 'Component 421', initialMode = Mode421.Compact }: Component421Props) {
  const [mode, setMode] = useState<Mode421>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems421(822, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode421.Compact ? Mode421.Expanded : Mode421.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode421.Hidden) return null;

  return (
    <section className={classNames('component-421', className, mode === Mode421.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode421.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1264 id={id + '-1264'} depth={depth + 1} onSelect={onSelect} />
        <Component1265 id={id + '-1265'} depth={depth + 1} onSelect={onSelect} />
        <Component1266 id={id + '-1266'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
