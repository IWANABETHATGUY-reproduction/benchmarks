import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1717 } from '../c17/c1717';
import { Component1718 } from '../c17/c1718';
import { Component1719 } from '../c17/c1719';

interface Item572<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode572 { Compact, Expanded, Hidden }

export interface Component572Props extends BaseProps {
  label?: string;
  initialMode?: Mode572;
  children?: ReactNode;
}

function computeItems572(seed: number, size: number): Item572[] {
  const items: Item572[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 77) % 997 });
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

export function Component572({ id, depth, className, onSelect, label = 'Component 572', initialMode = Mode572.Compact }: Component572Props) {
  const [mode, setMode] = useState<Mode572>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems572(77, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode572.Compact ? Mode572.Expanded : Mode572.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode572.Hidden) return null;

  return (
    <section className={classNames('component-572', className, mode === Mode572.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode572.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1717 id={id + '-1717'} depth={depth + 1} onSelect={onSelect} />
        <Component1718 id={id + '-1718'} depth={depth + 1} onSelect={onSelect} />
        <Component1719 id={id + '-1719'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
