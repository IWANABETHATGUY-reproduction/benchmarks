import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4570 } from '../c45/c4570';
import { Component4571 } from '../c45/c4571';
import { Component4572 } from '../c45/c4572';

interface Item1523<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1523 { Compact, Expanded, Hidden }

export interface Component1523Props extends BaseProps {
  label?: string;
  initialMode?: Mode1523;
  children?: ReactNode;
}

function computeItems1523(seed: number, size: number): Item1523[] {
  const items: Item1523[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 679) % 997 });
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

export function Component1523({ id, depth, className, onSelect, label = 'Component 1523', initialMode = Mode1523.Compact }: Component1523Props) {
  const [mode, setMode] = useState<Mode1523>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1523(679, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1523.Compact ? Mode1523.Expanded : Mode1523.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1523.Hidden) return null;

  return (
    <section className={classNames('component-1523', className, mode === Mode1523.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1523.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4570 id={id + '-4570'} depth={depth + 1} onSelect={onSelect} />
        <Component4571 id={id + '-4571'} depth={depth + 1} onSelect={onSelect} />
        <Component4572 id={id + '-4572'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
