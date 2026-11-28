import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4510 } from '../c45/c4510';
import { Component4511 } from '../c45/c4511';
import { Component4512 } from '../c45/c4512';

interface Item1503<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1503 { Compact, Expanded, Hidden }

export interface Component1503Props extends BaseProps {
  label?: string;
  initialMode?: Mode1503;
  children?: ReactNode;
}

function computeItems1503(seed: number, size: number): Item1503[] {
  const items: Item1503[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 451) % 997 });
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

export function Component1503({ id, depth, className, onSelect, label = 'Component 1503', initialMode = Mode1503.Compact }: Component1503Props) {
  const [mode, setMode] = useState<Mode1503>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1503(451, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1503.Compact ? Mode1503.Expanded : Mode1503.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1503.Hidden) return null;

  return (
    <section className={classNames('component-1503', className, mode === Mode1503.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1503.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4510 id={id + '-4510'} depth={depth + 1} onSelect={onSelect} />
        <Component4511 id={id + '-4511'} depth={depth + 1} onSelect={onSelect} />
        <Component4512 id={id + '-4512'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
