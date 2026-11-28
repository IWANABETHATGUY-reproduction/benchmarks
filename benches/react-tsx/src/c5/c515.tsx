import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1546 } from '../c15/c1546';
import { Component1547 } from '../c15/c1547';
import { Component1548 } from '../c15/c1548';

interface Item515<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode515 { Compact, Expanded, Hidden }

export interface Component515Props extends BaseProps {
  label?: string;
  initialMode?: Mode515;
  children?: ReactNode;
}

function computeItems515(seed: number, size: number): Item515[] {
  const items: Item515[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 5) % 997 });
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

export function Component515({ id, depth, className, onSelect, label = 'Component 515', initialMode = Mode515.Compact }: Component515Props) {
  const [mode, setMode] = useState<Mode515>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems515(5, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode515.Compact ? Mode515.Expanded : Mode515.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode515.Hidden) return null;

  return (
    <section className={classNames('component-515', className, mode === Mode515.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode515.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1546 id={id + '-1546'} depth={depth + 1} onSelect={onSelect} />
        <Component1547 id={id + '-1547'} depth={depth + 1} onSelect={onSelect} />
        <Component1548 id={id + '-1548'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
