import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1711 } from '../c17/c1711';
import { Component1712 } from '../c17/c1712';
import { Component1713 } from '../c17/c1713';

interface Item570<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode570 { Compact, Expanded, Hidden }

export interface Component570Props extends BaseProps {
  label?: string;
  initialMode?: Mode570;
  children?: ReactNode;
}

function computeItems570(seed: number, size: number): Item570[] {
  const items: Item570[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 889) % 997 });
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

export function Component570({ id, depth, className, onSelect, label = 'Component 570', initialMode = Mode570.Compact }: Component570Props) {
  const [mode, setMode] = useState<Mode570>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems570(889, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode570.Compact ? Mode570.Expanded : Mode570.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode570.Hidden) return null;

  return (
    <section className={classNames('component-570', className, mode === Mode570.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode570.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1711 id={id + '-1711'} depth={depth + 1} onSelect={onSelect} />
        <Component1712 id={id + '-1712'} depth={depth + 1} onSelect={onSelect} />
        <Component1713 id={id + '-1713'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
