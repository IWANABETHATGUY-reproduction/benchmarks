import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1456 } from '../c14/c1456';
import { Component1457 } from '../c14/c1457';
import { Component1458 } from '../c14/c1458';

interface Item485<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode485 { Compact, Expanded, Hidden }

export interface Component485Props extends BaseProps {
  label?: string;
  initialMode?: Mode485;
  children?: ReactNode;
}

function computeItems485(seed: number, size: number): Item485[] {
  const items: Item485[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 655) % 997 });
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

export function Component485({ id, depth, className, onSelect, label = 'Component 485', initialMode = Mode485.Compact }: Component485Props) {
  const [mode, setMode] = useState<Mode485>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems485(655, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode485.Compact ? Mode485.Expanded : Mode485.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode485.Hidden) return null;

  return (
    <section className={classNames('component-485', className, mode === Mode485.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode485.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1456 id={id + '-1456'} depth={depth + 1} onSelect={onSelect} />
        <Component1457 id={id + '-1457'} depth={depth + 1} onSelect={onSelect} />
        <Component1458 id={id + '-1458'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
