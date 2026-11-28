import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1636 } from '../c16/c1636';
import { Component1637 } from '../c16/c1637';
import { Component1638 } from '../c16/c1638';

interface Item545<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode545 { Compact, Expanded, Hidden }

export interface Component545Props extends BaseProps {
  label?: string;
  initialMode?: Mode545;
  children?: ReactNode;
}

function computeItems545(seed: number, size: number): Item545[] {
  const items: Item545[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 125) % 997 });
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

export function Component545({ id, depth, className, onSelect, label = 'Component 545', initialMode = Mode545.Compact }: Component545Props) {
  const [mode, setMode] = useState<Mode545>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems545(125, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode545.Compact ? Mode545.Expanded : Mode545.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode545.Hidden) return null;

  return (
    <section className={classNames('component-545', className, mode === Mode545.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode545.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1636 id={id + '-1636'} depth={depth + 1} onSelect={onSelect} />
        <Component1637 id={id + '-1637'} depth={depth + 1} onSelect={onSelect} />
        <Component1638 id={id + '-1638'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
